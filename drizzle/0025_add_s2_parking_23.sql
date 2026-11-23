INSERT INTO units (id, floor_id, identifier, type, coordinates, state, created_at, updated_at)
SELECT
  'unit_S2_23', id, '23', 'STORAGE',
  '{"x":50.08,"y":26.6,"path":"M 44 23.1 L 56.16 23.1 L 56.16 30.1 L 44 30.1 Z"}',
  'AVAILABLE', unixepoch(), unixepoch()
FROM floors
WHERE id = 'floor_S2' AND deleted_at IS NULL
  AND NOT EXISTS (
    SELECT 1 FROM units WHERE floor_id = 'floor_S2' AND identifier = '23'
  )
ON CONFLICT(id) DO NOTHING;
