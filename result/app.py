from flask import Flask, jsonify, send_from_directory
import psycopg2
import logging

app = Flask(__name__, static_folder='../static/result', static_url_path='')

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s %(levelname)s %(message)s')

def get_db_connection():
    try:
        conn = psycopg2.connect(host='db', database='votes', user='user', password='password')
        return conn
    except psycopg2.OperationalError as e:
        logging.error(f"Database connection failed: {e}")
        return None

@app.route('/results', methods=['GET'])
def results():
    conn = get_db_connection()
    if conn is None:
        return jsonify({'status': 'error', 'message': 'Database connection failed'}), 500

    cur = conn.cursor()
    cur.execute('SELECT * FROM votes')
    rows = cur.fetchall()
    results = [{'name': row[0], 'vote_number': row[1], 'last_vote': row[2]} for row in rows]
    cur.close()
    conn.close()
    return jsonify(results)

@app.route('/')
def serve_result_page():
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/<path:path>')
def serve_static_files(path):
    return send_from_directory(app.static_folder, path)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=6111)