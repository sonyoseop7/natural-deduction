let newCompound = document.querySelector('#new-compound');
let addCompoundBtn = document.querySelector('#add-compound-btn');
let compoundList = document.querySelector('#compound-list');


addCompoundBtn.addEventListener('click', function() {
    // Create a new compound item
    let li = document.createElement('li');
    li.textContent = newCompound.value;

    let btn = document.createElement('button');
    btn.textContent = '[X]';
    btn.className = 'remove-btn';
    btn.addEventListener('click', function() {
        compoundList.removeChild(li);
    });
    li.appendChild(btn);
    // Append the new compound item to the list 
    compoundList.appendChild(li);
    newCompound.value = ''; // Clear the input field after adding
    newCompound.focus(); // Focus back on the input field 
});

// 단순명제 추가 기능
let newPrimary = document.querySelector('#new-primary');
let addPrimaryBtn = document.querySelector('#add-primary-btn');
let primaryList = document.querySelector('#primary-list');

addPrimaryBtn.addEventListener('click', function() {
    // Create a new primary item
    let li = document.createElement('li');
    li.textContent = newPrimary.value;

    let btn = document.createElement('button');
    btn.textContent = '[X]';
    btn.className = 'remove-btn';
    btn.addEventListener('click', function() {
        primaryList.removeChild(li);
    });
    li.appendChild(btn);
    // Append the new primary item to the list
    primaryList.appendChild(li);
    newPrimary.value = ''; // Clear the input field after adding
    newPrimary.focus(); // Focus back on the input field
});


let newSymbolic = document.querySelector('#new-symbolic');
let ns1 = document.querySelector('#ns1');
let ns2 = document.querySelector('#ns2');
let ns3 = document.querySelector('#ns3');
let ruleSelect = document.querySelector('#natual-deduction-rule');
let addSymbolicBtn = document.querySelector('#add-symbolic-btn');
let symbolicList = document.querySelector('#symbolic-list');

let indentLevel = 0; // 가정(assumption) 들여쓰기 단계

addSymbolicBtn.addEventListener('click', function() {
    if (newSymbolic.value.trim() === '') return; // 빈 명제는 추가하지 않음

    // 규칙에 사용된 줄 번호(ns1~ns3)를 모은다. 빈 칸은 제외
    let refs = [ns1.value, ns2.value, ns3.value]
        .filter(function(n) { return n.trim() !== ''; })
        .join(', ');

    // 근거 = 줄 번호 + 규칙 이름
    let rule = ruleSelect.value;
    let justification = (refs === '') ? rule : refs + ' ' + rule;

    let li = document.createElement('li');
    // 명제와 근거 사이를 띄우기 위해 줄바꿈없는 공백(\u00a0) 사용
    li.textContent = newSymbolic.value + '\u00a0\u00a0\u00a0\u00a0' + justification;
    li.style.marginLeft = (indentLevel * 30) + 'px'; // 가정 안이면 들여쓰기

    let btn = document.createElement('button');
    btn.textContent = '[X]';
    btn.className = 'remove-btn';
    btn.addEventListener('click', function() {
        symbolicList.removeChild(li);
    });
    li.appendChild(btn);
    symbolicList.appendChild(li);

    // 입력창 비우기
    newSymbolic.value = '';
    ns1.value = '';
    ns2.value = '';
    ns3.value = '';
    newSymbolic.focus();
});

// ===== 기호 입력 버튼 (∼ ∧ ∨ → ↔) =====
// 커서 위치에 기호를 삽입한다.
function insertSymbol(symbol) {
    let start = newSymbolic.selectionStart;
    let end = newSymbolic.selectionEnd;
    let text = newSymbolic.value;
    newSymbolic.value = text.slice(0, start) + symbol + text.slice(end);
    newSymbolic.focus();
    let pos = start + symbol.length;
    newSymbolic.selectionStart = pos;
    newSymbolic.selectionEnd = pos;
}

document.querySelector('#not-btn').addEventListener('click', function() { insertSymbol('∼'); });
document.querySelector('#and-btn').addEventListener('click', function() { insertSymbol('∧'); });
document.querySelector('#or-btn').addEventListener('click', function() { insertSymbol('∨'); });
document.querySelector('#imp-btn').addEventListener('click', function() { insertSymbol('→'); });
document.querySelector('#bi-imp-btn').addEventListener('click', function() { insertSymbol('↔'); });

// ===== 가정(assumption) 열기/닫기 =====
document.querySelector('#open-assumption-btn').addEventListener('click', function() {
    indentLevel++; // 한 단계 들여쓰기 (가정 시작)
});
document.querySelector('#close-assumption-btn').addEventListener('click', function() {
    if (indentLevel > 0) indentLevel--; // 한 단계 내어쓰기 (가정 종료)
});