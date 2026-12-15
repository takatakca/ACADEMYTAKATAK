-- Deterministic comparison of every public Academy table and every row.
-- Data is synthetic; the output stays in private temporary files.
SELECT format('SELECT %L || ''|'' || count(*)::text FROM public.%I;',tablename,tablename)
FROM pg_tables WHERE schemaname='public' ORDER BY tablename
\gexec
SELECT format('SELECT %L || ''|'' || to_jsonb(t)::text FROM public.%I AS t ORDER BY to_jsonb(t)::text COLLATE "C";',tablename,tablename)
FROM pg_tables WHERE schemaname='public' ORDER BY tablename
\gexec
