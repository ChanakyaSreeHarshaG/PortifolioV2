export interface SampleOrder {
  id: number;
  city: string;
  amount: number;
}

// 36 deterministic fictional orders mirroring the Work-Lab sample dataset
export const SAMPLE_ORDERS: SampleOrder[] = Array.from({ length: 36 }, (_, i) => {
  const cities = ["Hyderabad", "Hyderabad", "Hyderabad", "Bengaluru", "Bengaluru", "Chennai"];
  const city = cities[i % cities.length];
  const amount = 260 + ((i * 73) % 410);
  return { id: i + 1, city, amount };
});

export interface SqlSuccess {
  ok: true;
  columns: string[];
  rows: (string | number | null)[][];
  truncated: boolean;
}

export interface SqlFailure {
  ok: false;
  error: string;
}

export type SqlResult = SqlSuccess | SqlFailure;

const MAX_ROWS = 100;

function compareValues(a: string | number | null, b: string | number | null, desc: boolean): number {
  const dir = desc ? -1 : 1;
  if (a === b) return 0;
  if (a === null) return -1 * dir;
  if (b === null) return 1 * dir;
  if (typeof a === "number" && typeof b === "number") return (a - b) * dir;
  return String(a).localeCompare(String(b)) * dir;
}

function evalAgg(
  exprRaw: string,
  groupRows: SampleOrder[]
): { label: string; value: string | number | null } | null {
  const asMatch = exprRaw.match(/^(.+?)\s+AS\s+([a-zA-Z_][a-zA-Z0-9_]*)$/i);
  const expr = (asMatch ? asMatch[1] : exprRaw).trim();
  const alias = asMatch ? asMatch[2] : null;

  const countMatch = expr.match(/^COUNT\s*\(\s*(\*|id|city|amount)\s*\)$/i);
  if (countMatch) {
    return { label: alias || "count", value: groupRows.length };
  }

  const sumMatch = expr.match(/^SUM\s*\(\s*amount\s*\)$/i);
  if (sumMatch) {
    return {
      label: alias || "sum_amount",
      value: groupRows.reduce((s, r) => s + r.amount, 0),
    };
  }

  const avgMatch = expr.match(/^AVG\s*\(\s*amount\s*\)$/i);
  if (avgMatch) {
    if (!groupRows.length) return { label: alias || "avg_amount", value: null };
    const avg = groupRows.reduce((s, r) => s + r.amount, 0) / groupRows.length;
    return { label: alias || "avg_amount", value: Math.round(avg * 100) / 100 };
  }

  const minMatch = expr.match(/^MIN\s*\(\s*amount\s*\)$/i);
  if (minMatch) {
    return {
      label: alias || "min_amount",
      value: groupRows.length ? Math.min(...groupRows.map((r) => r.amount)) : null,
    };
  }

  const maxMatch = expr.match(/^MAX\s*\(\s*amount\s*\)$/i);
  if (maxMatch) {
    return {
      label: alias || "max_amount",
      value: groupRows.length ? Math.max(...groupRows.map((r) => r.amount)) : null,
    };
  }

  if (/^(id|city|amount)$/i.test(expr)) {
    const col = expr.toLowerCase() as keyof SampleOrder;
    return {
      label: alias || col,
      value: groupRows.length ? groupRows[0][col] : null,
    };
  }

  return null;
}

/**
 * Safe, zero-eval, CSP-strict read-only SQL subset evaluator for the
 * disposable 36-row sample `orders(id, city, amount)` dataset.
 */
export function runSampleSql(rawSql: string): SqlResult {
  const cleaned = rawSql.trim().replace(/;+\s*$/, "").replace(/\s+/g, " ");
  if (!cleaned) {
    return { ok: false, error: "Enter a SELECT query against the sample orders table." };
  }

  if (/\b(DROP|DELETE|INSERT|UPDATE|ALTER|CREATE|TRUNCATE|ATTACH|PRAGMA)\b/i.test(cleaned)) {
    return {
      ok: false,
      error: "Read-only sandbox: only SELECT queries are allowed on the sample dataset.",
    };
  }

  const match = cleaned.match(
    /^SELECT\s+(.+?)\s+FROM\s+orders(?:\s+WHERE\s+(.+?))?(?:\s+GROUP\s+BY\s+(.+?))?(?:\s+ORDER\s+BY\s+(.+?))?(?:\s+LIMIT\s+(\d+))?$/i
  );

  if (!match) {
    return {
      ok: false,
      error:
        "Syntax error: try SELECT city, COUNT(*) AS orders FROM orders GROUP BY city ORDER BY orders DESC;",
    };
  }

  const [, selectClause, whereClause, groupClause, orderClause, limitStr] = match;
  let working = [...SAMPLE_ORDERS];

  // Optional WHERE filter (id, city, amount)
  if (whereClause) {
    const cond = whereClause.match(
      /^(id|city|amount)\s*(=|!=|<>|>=|<=|>|<)\s*(?:'([^']*)'|"([^"]*)"|(-?\d+(?:\.\d+)?))$/i
    );
    if (!cond) {
      return {
        ok: false,
        error: `Unsupported WHERE clause "${whereClause}". Try: WHERE city = 'Hyderabad' or WHERE amount > 400.`,
      };
    }
    const field = cond[1].toLowerCase() as keyof SampleOrder;
    const op = cond[2];
    const target: string | number =
      cond[3] !== undefined ? cond[3] : cond[4] !== undefined ? cond[4] : Number(cond[5]);

    working = working.filter((row) => {
      const val = row[field];
      if (op === "=") return String(val).toLowerCase() === String(target).toLowerCase();
      if (op === "!=" || op === "<>") return String(val).toLowerCase() !== String(target).toLowerCase();
      if (typeof val === "number" && typeof target === "number") {
        if (op === ">") return val > target;
        if (op === ">=") return val >= target;
        if (op === "<") return val < target;
        if (op === "<=") return val <= target;
      }
      return false;
    });
  }

  const selectItems = selectClause.split(",").map((s) => s.trim());
  const isStar = selectItems.length === 1 && selectItems[0] === "*";
  const hasAgg = /\b(COUNT|SUM|AVG|MIN|MAX)\s*\(/i.test(selectClause);

  let columns: string[] = [];
  let rows: (string | number | null)[][] = [];

  if (groupClause || hasAgg) {
    const groupKey = groupClause ? groupClause.trim().toLowerCase() : null;
    if (groupKey && !["id", "city", "amount"].includes(groupKey)) {
      return { ok: false, error: `Unknown GROUP BY column "${groupKey}". Available: id, city, amount.` };
    }

    const groups = new Map<string, SampleOrder[]>();
    if (groupKey) {
      const k = groupKey as keyof SampleOrder;
      for (const row of working) {
        const keyVal = String(row[k]);
        const bucket = groups.get(keyVal) || [];
        bucket.push(row);
        groups.set(keyVal, bucket);
      }
    } else {
      groups.set("__all__", working);
    }

    const parsedCols: string[] = [];
    for (const item of selectItems) {
      const probe = evalAgg(item, working.length ? [working[0]] : []);
      if (!probe) {
        return {
          ok: false,
          error: `Unsupported SELECT expression "${item}". Available columns: id, city, amount and COUNT/SUM/AVG/MIN/MAX.`,
        };
      }
      parsedCols.push(probe.label);
    }
    columns = parsedCols;

    for (const bucket of groups.values()) {
      const outRow = selectItems.map((item) => evalAgg(item, bucket)?.value ?? null);
      rows.push(outRow);
    }
  } else if (isStar) {
    columns = ["id", "city", "amount"];
    rows = working.map((r) => [r.id, r.city, r.amount]);
  } else {
    const colSpecs: { key: keyof SampleOrder; label: string }[] = [];
    for (const item of selectItems) {
      const asMatch = item.match(/^(id|city|amount)(?:\s+AS\s+([a-zA-Z_][a-zA-Z0-9_]*))?$/i);
      if (!asMatch) {
        return { ok: false, error: `Unknown column "${item}". Available columns: id, city, amount.` };
      }
      colSpecs.push({
        key: asMatch[1].toLowerCase() as keyof SampleOrder,
        label: asMatch[2] || asMatch[1].toLowerCase(),
      });
    }
    columns = colSpecs.map((c) => c.label);
    rows = working.map((r) => colSpecs.map((c) => r[c.key]));
  }

  // Optional ORDER BY
  if (orderClause) {
    const ordMatch = orderClause.match(/^([a-zA-Z_][a-zA-Z0-9_]*)(?:\s+(ASC|DESC))?$/i);
    if (!ordMatch) {
      return { ok: false, error: `Unsupported ORDER BY "${orderClause}".` };
    }
    const colName = ordMatch[1].toLowerCase();
    const desc = (ordMatch[2] || "ASC").toUpperCase() === "DESC";
    const colIdx = columns.findIndex((c) => c.toLowerCase() === colName);
    if (colIdx === -1) {
      return { ok: false, error: `Cannot ORDER BY "${ordMatch[1]}" — column not in SELECT list.` };
    }
    rows.sort((a, b) => compareValues(a[colIdx], b[colIdx], desc));
  }

  const requestedLimit = limitStr ? Math.max(0, Number(limitStr)) : MAX_ROWS;
  const effectiveLimit = Math.min(MAX_ROWS, requestedLimit);
  const truncated = rows.length > MAX_ROWS;
  rows = rows.slice(0, effectiveLimit);

  return { ok: true, columns, rows, truncated };
}
