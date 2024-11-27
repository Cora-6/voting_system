from flask import Flask, request, jsonify
import psycopg2
import datetime

app = Flask(__name__, static_folder='../static/voting', static_url_path='')

def get_db_connection():
    conn = psycopg2.connect(host='db', database='votes', user='user', password='password')
    return conn

@app.route('/vote', methods=['POST'])
def vote():
    option = request.json['option']
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("UPDATE votes SET vote_number = vote_number + 1, last_vote = %s WHERE name = %s",
                (datetime.datetime.now(), option))
    conn.commit()
    cur.close()
    conn.close()
    return jsonify({'status': 'success'})

@app.route('/logs', methods=['GET'])
def logs():
    with open('logs.txt', 'r') as f:
        return f.read()

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=6110)