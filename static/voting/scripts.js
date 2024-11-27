document.getElementById('vote-cat').addEventListener('click', () => vote('Cats'));
document.getElementById('vote-dog').addEventListener('click', () => vote('Dogs'));

function vote(option) {
    fetch('http://localhost:6110/vote', {  // 指定端口
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ option })
    })
    .then(response => response.json())
    .then(data => {
        document.getElementById('message').textContent = 'Thank you for voting!';
    })
    .catch(error => console.error('Error:', error));
}