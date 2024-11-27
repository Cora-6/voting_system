from flask import Flask, request, jsonify, send_from_directory
import psycopg2
import datetime
import logging
from flask_cors import CORS

app = Flask(__name__, static_folder='./static', static_url_path='')
CORS(app)

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s %(levelname)s %(message)s')

def get_db_connection():
    try:
        conn = psycopg2.connect(host='db', database='votingdb', user='user', password='password')
        return conn
    except psycopg2.OperationalError as e:
        logging.error(f"Database connection failed: {e}")
        return None

@app.route('/vote', methods=['POST'])
def vote():
    option = request.json['option']
    conn = get_db_connection()
    if conn is None:
        return jsonify({'status': 'error', 'message': 'Database connection failed'}), 500

    cur = conn.cursor()
    cur.execute("UPDATE votes SET vote_count = vote_count + 1, last_vote = %s WHERE name = %s",
                (datetime.datetime.now(), option))
    conn.commit()
    cur.close()
    conn.close()

    # Log the vote
    logging.info(f"Vote recorded: {option} at {datetime.datetime.now()}")

    return jsonify({'status': 'success'})

@app.route('/logs', methods=['GET'])
def logs():
    with open('logs.txt', 'r') as f:
        return f.read()

@app.route('/<path:path>')
def serve_static_files(path):
    return send_from_directory(app.static_folder, path)

@app.route('/')
def serve_voting_page():
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/show_votes', methods=['GET'])
def show_votes():
    conn = get_db_connection()
    if conn is None:
        return jsonify({'status': 'error', 'message': 'Database connection failed'}), 500

    try:
        with conn.cursor() as cur:
            cur.execute("SELECT * FROM votes")
            rows = cur.fetchall()
            return jsonify(rows)
    except Exception as e:
        logging.error(f"Error fetching votes: {e}")
        return jsonify({'status': 'error', 'message': 'Failed to fetch votes'}), 500
    finally:
        conn.close()

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=6110, debug=True)