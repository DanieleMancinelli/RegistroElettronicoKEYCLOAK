from flask import Flask, request, jsonify, g
from flask_cors import CORS
from auth import require_auth, require_role # Assumiamo che auth.py sia già presente dalla lezione
from DatabaseWrapper import DatabaseWrapper

app = Flask(__name__)
CORS(app)

db = DatabaseWrapper()

@app.route("/voti", methods=["GET"])
@require_auth
def get_voti():
    ruoli = g.user.get("realm_access", {}).get("roles", [])
    
    if "docente" in ruoli:
        voti = db.get_tutti_i_voti()
        return jsonify({"voti": voti})
    elif "studente" in ruoli:
        username = g.user.get("preferred_username")
        voti = db.get_voti_studente(username)
        return jsonify({"voti": voti})
    else:
        return jsonify({"error": "Ruolo non autorizzato"}), 403

@app.route("/voti", methods=["POST"])
@require_auth
@require_role("docente")
def add_voto():
    data = request.json
    docente = g.user.get("preferred_username")
    studente = data.get("studente")
    materia = data.get("materia")
    voto = data.get("voto")

    if not all([studente, materia, voto]):
        return jsonify({"error": "Dati mancanti (studente, materia, voto)"}), 400

    db.inserisci_voto(docente, studente, materia, voto)
    return jsonify({"message": "Voto inserito con successo"}), 201

if __name__ == "__main__":
    app.run(host='0.0.0.0', port=5000, debug=True)
