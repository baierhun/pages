# CS Academy Sign-Up Instructions

We will be using **CS Academy** for coding assignments and projects this year.

## Step 1: Go to the Sign-In Page  
Click the link below:

👉 <a href="https://academy.cs.cmu.edu/new-student/FY69-NY85" target="_blank" rel="noopener noreferrer">Block 1 CS Academy</a> Code: <code>FY69-NY85</code> <button class="copy-btn" data-copy="FY69-NY85">Copy</button>

👉 <a href="https://academy.cs.cmu.edu/new-student/TD45-HK86" target="_blank" rel="noopener noreferrer">Block 7 CS Academy</a> Code: <code>TD45-HK86</code> <button class="copy-btn" data-copy="TD45-HK86">Copy</button>

## Step 2: Sign In with Google  
- Click **Sign in with Google**  
- Choose your **school Google account**  
- Make sure you are logged in with your school email (not a personal account)

## Step 3: Join the Class  
After signing in, confirm that you are enrolled in the correct class section.

Registration Code: <code>QM48-QW26</code> <button class="copy-btn" data-copy="QM48-QW26">Copy</button>

---

Once you are finished, let me know so I can verify that you are successfully enrolled.

<style>
  .copy-btn {
    margin-left: 6px;
    padding: 2px 8px;
    font-size: 12px;
    font-family: inherit;
    cursor: pointer;
    background-color: #f6f8fa;
    color: #24292f;
    border: 1px solid #d0d7de;
    border-radius: 6px;
    vertical-align: middle;
    transition: background-color 0.15s ease;
  }
  .copy-btn:hover {
    background-color: #eaeef2;
  }
  .copy-btn.copied {
    background-color: #dafbe1;
    border-color: #4ac26b;
    color: #1a7f37;
  }
</style>

<script>
  document.querySelectorAll('.copy-btn').forEach((button) => {
    button.addEventListener('click', async () => {
      const code = button.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(code);
        button.textContent = 'Copied!';
        button.classList.add('copied');
        setTimeout(() => {
          button.textContent = 'Copy';
          button.classList.remove('copied');
        }, 2000);
      } catch (err) {
        console.error('Failed to copy: ', err);
      }
    });
  });
</script>