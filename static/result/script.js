function fetchResults() {
    fetch('/results')  // 使用相对路径
    .then(response => response.json())
    .then(data => {
        const resultsDiv = document.getElementById('results');
        resultsDiv.innerHTML = '';
        const totalVotes = data.reduce((acc, curr) => acc + curr.vote_number, 0);
        data.forEach(item => {
            const resultItem = document.createElement('div');
            resultItem.className = 'result-item';
            resultItem.innerHTML = `
                <h2>${item.name}</h2>
                <p>Votes: ${item.vote_number}</p>
                <p>Percentage: ${(item.vote_number / totalVotes * 100).toFixed(2)}%</p>
                <p>Last Vote: ${item.last_vote}</p>
            `;
            resultsDiv.appendChild(resultItem);
        });
    })
    .catch(error => {
        console.error('Error:', error);
        const resultsDiv = document.getElementById('results');
        resultsDiv.innerHTML = '<p>Error fetching results. Please try again later.</p>';
    });
}

setInterval(fetchResults, 5000); // 每5秒刷新一次结果
fetchResults(); // 初次获取结果