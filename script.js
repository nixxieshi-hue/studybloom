const dateEl = document.getElementById('todayDate');
const now = new Date();
dateEl.textContent = now.toLocaleDateString('en-US', {month:'short', day:'numeric', year:'numeric'});
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');
function updateCount(){ taskCount.textContent = taskList.querySelectorAll('.task-row input:not(:checked)').length; }
taskList.addEventListener('change', updateCount);
document.getElementById('taskForm').addEventListener('submit', (e)=>{
  e.preventDefault();
  const input = document.getElementById('taskInput');
  const value = input.value.trim();
  if(!value) return;
  const label = document.createElement('label');
  label.className = 'task-row';
  const checkbox = document.createElement('input'); checkbox.type='checkbox';
  const check = document.createElement('span'); check.className='custom-check';
  const text = document.createElement('span'); text.className='task-text';
  const strong = document.createElement('strong'); strong.textContent=value;
  const small = document.createElement('small'); small.textContent='Added just now · Personal task';
  const dot = document.createElement('span'); dot.className='task-dot purple-dot';
  text.append(strong,small); label.append(checkbox,check,text,dot); taskList.append(label);
  input.value=''; updateCount();
});
document.querySelectorAll('.nav-link').forEach(link=>link.addEventListener('click',()=>{
  document.querySelectorAll('.nav-link').forEach(item=>item.classList.remove('active'));
  link.classList.add('active');
}));
updateCount();
