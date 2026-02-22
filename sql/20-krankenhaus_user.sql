CREATE ROLE read_only_krankenhaus WITH LOGIN PASSWORD 'krankenhaus'; --replace Password

GRANT SELECT ON pflegepersonal TO read_only_krankenhaus;
GRANT SELECT ON Arzt TO read_only_krankenhaus;
GRANT SELECT ON Stationen TO read_only_krankenhaus;
GRANT SELECT ON Zimmer TO read_only_krankenhaus;
GRANT SELECT ON Patienten TO read_only_krankenhaus;
GRANT SELECT ON Stationspersonal TO read_only_krankenhaus;
GRANT SELECT ON Behandeln TO read_only_krankenhaus;