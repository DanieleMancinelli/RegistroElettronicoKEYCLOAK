import pymysql
import os
from dotenv import load_dotenv

load_dotenv()

class DatabaseWrapper:
    def __init__(self):
        self.db_config = {
            'host': os.getenv("DB_HOST"),
            'user': os.getenv("DB_USER"),
            'password': os.getenv("DB_PASSWORD"),
            'database': os.getenv("DB_NAME"),
            'port': int(os.getenv("DB_PORT", 3306)),
            'cursorclass': pymysql.cursors.DictCursor
        }
        self.create_table()

    def connect(self):
        return pymysql.connect(**self.db_config)

    def execute_query(self, query, params=()):
        conn = self.connect()
        try:
            with conn.cursor() as cursor:
                cursor.execute(query, params)
                conn.commit()
        finally:
            conn.close()

    def fetch_query(self, query, params=()):
        conn = self.connect()
        try:
            with conn.cursor() as cursor:
                cursor.execute(query, params)
                return cursor.fetchall()
        finally:
            conn.close()

    def create_table(self):
        query = '''
        CREATE TABLE IF NOT EXISTS voti (
            id INT AUTO_INCREMENT PRIMARY KEY,
            docente VARCHAR(100) NOT NULL,
            studente VARCHAR(100) NOT NULL,
            materia VARCHAR(100) NOT NULL,
            voto DECIMAL(4, 2) NOT NULL
        )
        '''
        self.execute_query(query)

    def get_tutti_i_voti(self):
        return self.fetch_query("SELECT * FROM voti")

    def get_voti_studente(self, username_studente):
        return self.fetch_query("SELECT * FROM voti WHERE studente = %s", (username_studente,))

    def inserisci_voto(self, docente, studente, materia, voto):
        query = "INSERT INTO voti (docente, studente, materia, voto) VALUES (%s, %s, %s, %s)"
        self.execute_query(query, (docente, studente, materia, voto))
