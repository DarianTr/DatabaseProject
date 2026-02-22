CREATE TABLE Users (
    id SERIAL PRIMARY KEY,
    username TEXT NOT NULL,
    password TEXT NOT NULL
);

CREATE TABLE UserToLevel (
    userID INTEGER NOT NULL,
    level INTEGER NOT NULL,
    triesNeeded INTEGER NOT NULL,
    done BOOLEAN NOT NULL,
    lastInput TEXT,
    FOREIGN KEY (userID)
        REFERENCES Users (id),
    FOREIGN KEY (level)
         REFERENCES Level (id)
);