function fetchResults() {
    fetch('/results')  // 使用相对路径
    .then(response => response.json())
    .then(data => {
        const resultsDiv = document.getElementById('results');
        resultsDiv.innerHTML = '';
        const totalVotes = data.reduce((acc, curr) => acc + curr.vote_count, 0);
        // Display total votes
        const totalVotesDiv = document.getElementById('total-votes');
        totalVotesDiv.innerHTML = `<h2>Total Votes: ${totalVotes}</h2>`;
        
        data.forEach(item => {
            const resultItem = document.createElement('div');
            resultItem.className = 'result-item';
            resultItem.innerHTML = `
                <h2>${item.name}</h2>
                <p>Votes: ${item.vote_count}</p>
                <p>Percentage: ${(item.vote_count / totalVotes * 100).toFixed(2)}%</p>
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
// document.addEventListener('DOMContentLoaded', () => {
//     function fetchResults() {
//         fetch('/results')  // 使用相对路径
//         .then(response => response.json())
//         .then(data => {
//             const resultTemplate = document.getElementById('result-template');
//             // resultTemplate.innerHTML = '';
//             if (!resultTemplate) {
//                 console.error('Error: result-template element not found');
//                 return;
//             }
//             const totalVotes = data.reduce((acc, curr) => acc + curr.vote_count, 0);
//             data.forEach(item => {
//                 const resultItem = resultTemplate.cloneNode(true);
//                 resultItem.style.display = 'block';
//                 resultItem.querySelector('.result-name').textContent = item.name;
//                 resultItem.querySelector('.result-votes').textContent = `Votes: ${item.vote_count}`;
//                 resultItem.querySelector('.result-percentage').textContent = `Percentage: ${(item.vote_count / totalVotes * 100).toFixed(2)}%`;
//                 resultItem.querySelector('.result-last-vote').textContent = `Last Vote: ${item.last_vote}`;
//                 resultTemplate.appendChild(resultItem);
//             });
//         })
//         .catch(error => {
//             console.error('Error:', error);
//             const resultsDiv = document.getElementById('results');
//             resultsDiv.innerHTML = `<p>Error fetching results: ${error.message}. Please try again later.</p>`;
//         });
//     }

//     setInterval(fetchResults, 5000); // 每5秒刷新一次结果
//     fetchResults(); // 初次获取结果
// });