-- CineLista — criação da tabela
-- Rode este script no Neon: SQL Editor -> cole tudo -> Run

CREATE TABLE IF NOT EXISTS titulos (
  id         SERIAL PRIMARY KEY,
  nome       VARCHAR(150) NOT NULL,
  tipo       VARCHAR(10)  NOT NULL CHECK (tipo IN ('filme', 'serie')),
  genero     VARCHAR(60)  NOT NULL,
  ano        INTEGER      NOT NULL,
  nota       NUMERIC(3,1) CHECK (nota >= 0 AND nota <= 10),
  assistido  BOOLEAN      NOT NULL DEFAULT FALSE,
  criado_em  TIMESTAMP    NOT NULL DEFAULT NOW()
);
