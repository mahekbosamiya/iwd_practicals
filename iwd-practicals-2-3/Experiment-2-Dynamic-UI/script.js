const uiForm = document.getElementById('uiForm');
const headingInput = document.getElementById('headingInput');
const messageInput = document.getElementById('messageInput');
const badgeInput = document.getElementById('badgeInput');
const resetBtn = document.getElementById('resetBtn');

const liveHeading = document.getElementById('liveHeading');
const liveParagraph = document.getElementById('liveParagraph');
const liveBadge = document.getElementById('liveBadge');
const charCount = document.getElementById('charCount');
const feedback = document.getElementById('feedback');

const DEFAULT_HEADING = 'Welcome to Intelligent Web Designing';
const DEFAULT_PARAGRAPH = 'Your dynamically updated text will appear here as you type or submit the form.';
const DEFAULT_BADGE = 'Ready';

function showFeedback(message, type) {
  feedback.textContent = message;
  feedback.className = `feedback ${type}`;
}

// Real-time input listeners for instant DOM updates
headingInput.addEventListener('input', () => {
  const val = headingInput.value.trim();
  liveHeading.textContent = val || DEFAULT_HEADING;
});

messageInput.addEventListener('input', () => {
  const val = messageInput.value;
  liveParagraph.textContent = val.trim() || DEFAULT_PARAGRAPH;
  charCount.textContent = val.length;
});

badgeInput.addEventListener('input', () => {
  const val = badgeInput.value.trim();
  liveBadge.textContent = val || DEFAULT_BADGE;
});

// Form submission with input validation
uiForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const headingVal = headingInput.value.trim();
  const messageVal = messageInput.value.trim();
  const badgeVal = badgeInput.value.trim();

  if (!headingVal && !messageVal && !badgeVal) {
    showFeedback('Validation Error: Please enter at least one value before updating.', 'error');
    return;
  }

  if (headingVal) liveHeading.textContent = headingVal;
  if (messageVal) liveParagraph.textContent = messageVal;
  if (badgeVal) liveBadge.textContent = badgeVal;

  showFeedback('Success: Webpage content updated dynamically!', 'success');
});

// Reset button handler
resetBtn.addEventListener('click', () => {
  uiForm.reset();
  liveHeading.textContent = DEFAULT_HEADING;
  liveParagraph.textContent = DEFAULT_PARAGRAPH;
  liveBadge.textContent = DEFAULT_BADGE;
  charCount.textContent = '0';
  showFeedback('Content reset to default values.', 'success');
});
