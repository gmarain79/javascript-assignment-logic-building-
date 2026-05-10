// Initialize Q9 colors
let q9Colors = ["Red", "Green", "Blue", "Yellow", "Purple"];

// ========== Q1 & Q2 ==========
function showQ1() {
    let arr = [];
    document.getElementById('q1-output').innerHTML = `
        <strong>Code:</strong> var studentNames_Literal = [];
        <br><strong>Result:</strong> ${JSON.stringify(arr)}
        <br><strong>Type:</strong> Array (Literal Notation)
        <br><strong>Length:</strong> ${arr.length}
    `;
}

function showQ2() {
    let arr = new Array();
    document.getElementById('q2-output').innerHTML = `
        <strong>Code:</strong> var studentNames_Object = new Array();
        <br><strong>Result:</strong> ${JSON.stringify(arr)}
        <br><strong>Type:</strong> Array (Object Notation)
        <br><strong>Length:</strong> ${arr.length}
    `;
}

// ========== Q3 ==========
function showQ3() {
    let arr = ["Apple", "Banana", "Cherry", "Dragon Fruit", "Elderberry"];
    document.getElementById('q3-output').innerHTML = `
        <strong>String Array:</strong>
        <br>${arr.join(", ")}
        <br><strong>Length:</strong> ${arr.length}
    `;
}

// ========== Q4 ==========
function showQ4() {
    let arr = [10, 20, 30, 40, 50, 60, 70];
    document.getElementById('q4-output').innerHTML = `
        <strong>Numbers Array:</strong>
        <br>${arr.join(", ")}
        <br><strong>Length:</strong> ${arr.length}
        <br><strong>Sum:</strong> ${arr.reduce((a, b) => a + b, 0)}
    `;
}

// ========== Q5 ==========
function showQ5() {
    let arr = [true, false, true, true, false];
    document.getElementById('q5-output').innerHTML = `
        <strong>Boolean Array:</strong>
        <br>${arr.join(", ")}
        <br><strong>Length:</strong> ${arr.length}
        <br><strong>True Count:</strong> ${arr.filter(x => x === true).length}
    `;
}

// ========== Q6 ==========
function showQ6() {
    let arr = ["John", 25, true, 3.14, "Pakistan", false, 100];
    document.getElementById('q6-output').innerHTML = `
        <strong>Mixed Array:</strong>
        <br>${arr.join(", ")}
        <br><strong>Length:</strong> ${arr.length}
        <br><strong>Elements:</strong> String, Number, Boolean, Float, String, Boolean, Number
    `;
}

// ========== Q7 ==========
function showQ7() {
    let qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M.Phil", "PhD"];
    let html = `
        <p><strong>Page 1 of 1 Arrays | JAVASCRIPT</strong></p>
        <p><strong>Education Qualifications in Pakistan:</strong></p>
        <div class="qualification-list">
    `;
    qualifications.forEach((qual, index) => {
        html += `<div class="qualification-item">${index + 1}. ${qual}</div>`;
    });
    html += `</div>`;
    document.getElementById('q7-output').innerHTML = html;
}

// ========== Q8 ==========
function showQ8() {
    let names = ["Ali", "Fatima", "Hassan"];
    let scores = [400, 450, 380];
    let total = 500;

    let html = `
        <table>
            <tr>
                <th>Student Name</th>
                <th>Score</th>
                <th>Percentage</th>
            </tr>
    `;
    names.forEach((name, i) => {
        let percentage = (scores[i] / total * 100).toFixed(2);
        html += `<tr>
            <td>${name}</td>
            <td>${scores[i]} / ${total}</td>
            <td>${percentage}%</td>
        </tr>`;
    });
    html += `</table>`;
    document.getElementById('q8-output').innerHTML = html;
}

// ========== Q9 ==========
function displayQ9Colors() {
    let html = q9Colors.map(color => {
        let bgColor = color.toLowerCase();
        return `<div class="color-box" style="background-color: ${bgColor};">${color}</div>`;
    }).join('');
    document.getElementById('q9-output').innerHTML = `
        <strong>Current Colors (${q9Colors.length} total):</strong>
        <div class="color-preview">${html}</div>
    `;
}

function Q9_addBeginning() {
    let color = prompt("What color do you want to add to the beginning?");
    if (color) {
        q9Colors.unshift(color);
        displayQ9Colors();
    }
}

function Q9_addEnd() {
    let color = prompt("What color do you want to add to the end?");
    if (color) {
        q9Colors.push(color);
        displayQ9Colors();
    }
}

function Q9_addTwoBeginning() {
    q9Colors.unshift("Cyan", "Magenta");
    displayQ9Colors();
}

function Q9_deleteFirst() {
    if (q9Colors.length > 0) {
        let removed = q9Colors.shift();
        displayQ9Colors();
        alert(`Removed: ${removed}`);
    }
}

function Q9_deleteLast() {
    if (q9Colors.length > 0) {
        let removed = q9Colors.pop();
        displayQ9Colors();
        alert(`Removed: ${removed}`);
    }
}

function Q9_addAtIndex() {
    let index = parseInt(document.getElementById('q9-index').value);
    let color = document.getElementById('q9-color-name').value;

    if (!isNaN(index) && color && index >= 0 && index <= q9Colors.length) {
        q9Colors.splice(index, 0, color);
        displayQ9Colors();
        document.getElementById('q9-color-name').value = '';
        document.getElementById('q9-index').value = '';
    } else {
        alert('Please enter a valid index and color name');
    }
}

function Q9_deleteAtIndex() {
    let index = parseInt(document.getElementById('q9-delete-index').value);
    let count = parseInt(document.getElementById('q9-delete-count').value);

    if (!isNaN(index) && !isNaN(count) && index >= 0 && count > 0) {
        q9Colors.splice(index, count);
        displayQ9Colors();
        document.getElementById('q9-delete-index').value = '';
        document.getElementById('q9-delete-count').value = '';
    } else {
        alert('Please enter valid values');
    }
}

function Q9_resetColors() {
    q9Colors = ["Red", "Green", "Blue", "Yellow", "Purple"];
    displayQ9Colors();
}

// ========== Q10 ==========
function showQ10() {
    let scores = [320, 450, 380, 290, 495, 355];
    let sortedScores = [...scores].sort((a, b) => a - b);

    let html = `
        <p><strong>Original Scores:</strong> ${scores.join(", ")}</p>
        <p><strong>Sorted Scores (Ascending):</strong> ${sortedScores.join(", ")}</p>
        <table>
            <tr>
                <th>Original</th>
                <th>Sorted</th>
            </tr>
    `;
    for (let i = 0; i < scores.length; i++) {
        html += `<tr><td>${scores[i]}</td><td>${sortedScores[i]}</td></tr>`;
    }
    html += `</table>`;
    document.getElementById('q10-output').innerHTML = html;
}

// Initialize Q9 display when page loads
window.addEventListener('load', function() {
    displayQ9Colors();
});
