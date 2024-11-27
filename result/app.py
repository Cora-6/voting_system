from flask import Flask, jsonify
import psycopg2

app = Flask(__name__, static_folder='../static/result', static_url_path='')

def get_db_connection():
    conn = psycopg2.connect(host='db', database='votes', user='user', password='password')
    return conn

@app.route('/results', methods=['GET'])
def results():
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute('SELECT * FROM votes')
    rows = cur.fetchall()
    results = [{'name': row[0], 'vote_number': row[1], 'last_vote': row[2]} for row in rows]
    cur.close()
    conn.close()
    return jsonify(results)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=6111)
