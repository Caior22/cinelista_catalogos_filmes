-- CineLista — títulos de exemplo (opcional)
-- Rode DEPOIS do schema.sql, para a lista não começar vazia.

INSERT INTO titulos (nome, tipo, genero, ano, nota, assistido) VALUES
  ('Central do Brasil',          'filme', 'Drama',             1998, 9.1, TRUE),
  ('O Auto da Compadecida',      'filme', 'Comédia',           2000, 9.0, TRUE),
  ('De Volta para o Futuro',     'filme', 'Ficção Científica', 1985, 9.2, TRUE),
  ('Meu Amigo Totoro',           'filme', 'Animação',          1988, 8.9, TRUE),
  ('Corra!',                     'filme', 'Terror',            2017, 8.4, TRUE),
  ('Mad Max: Estrada da Fúria',  'filme', 'Ação',              2015, NULL, FALSE),
  ('Ainda Estou Aqui',           'filme', 'Drama',             2024, NULL, FALSE),
  ('Sherlock',                   'serie', 'Suspense',          2010, 9.1, TRUE),
  ('Brooklyn Nine-Nine',         'serie', 'Comédia',           2013, 8.7, TRUE),
  ('Avatar: A Lenda de Aang',    'serie', 'Animação',          2005, 9.4, TRUE),
  ('Ruptura',                    'serie', 'Ficção Científica', 2022, NULL, FALSE),
  ('Sintonia',                   'serie', 'Drama',             2019, NULL, FALSE);
