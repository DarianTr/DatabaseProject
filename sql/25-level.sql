
CREATE TABLE IF NOT EXISTS MODULE (
                                      id INTEGER PRIMARY KEY,
                                      description TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS LEVEL (
    id INTEGER PRIMARY KEY,
    solutionQuery TEXT NOT NULL,
    description TEXT NOT NULL,
    module INTEGER NOT NULL,
    name TEXT NOT NULL,
    FOREIGN KEY (module)
         REFERENCES MODULE (id)
);
