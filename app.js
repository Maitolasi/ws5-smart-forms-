const form = document.getElementById('signupForm');
const summary = document.getElementById('error-summary');
const companySection = document.getElementById('companyFields');

const fields = {
    name: document.getElementById('name'),
    email: document.getElementById('email'),
    password: document.getElementById('password'),
    phone: document.getElementById('phone'),
    companyToggle: document.getElementById('companyToggle'),
    company: document.getElementById('company'),
    hp: document.getElementById('hp')
};

const errorEls = {
    name: document.getElementById('nameError'),
    email: document.getElementById('emailError'),
    password: document.getElementById('passwordError'),
    phone: document.getElementById('phoneError'),
    company: document.getElementById('companyError'),
};

function setInvalid(el, msgEl) {
    const invalid = !el.checkValidity();
    el.setAttribute('aria-invalid', String(invalid));
    msgEl.textContent = el.validationMessage;
    return !invalid;
}

function validateName() {
    const el = fields.name;
    el.setCustomValidity('');
    if (el.validity.valueMissing)
        el.setCustomValidity('Name is required');
    else if (el.value.trim().length < 2)
        el.setCustomValidity('Name must be at least 2 characters');
    return setInvalid(el, errorEls.name);

}

function validateEmail() {
    const el = fields.email;
    el.setCustomValidity('');
    if (el.validity.valueMissing) {
        el.setCustomValidity('Email is required');
    } else if (!el.validity.valid) {
        el.setCustomValidity('Enter a valid email');
    }
    return setInvalid(el, errorEls.email);
}

function validatePhone() {
    const el = fields.phone;
    el.setCustomValidity('');
    if (el.validity.valueMissing) {
        el.setCustomValidity('Phone number is required');
    } else if (!/^\+?\d{7,15}$/.test(el.value.trim())) {
        el.setCustomValidity('Enter a valid phone number');
    }
    return setInvalid(el, errorEls.phone);
}

function validateCompany() {
    const el = fields.company;
    el.setCustomValidity('');
    if (fields.companyToggle.checked && el.validity.valueMissing) {
        el.setCustomValidity('Company name is required');
    }
    return setInvalid(el, errorEls.company);
}


fields.companyToggle.addEventListener('change', () => {
    companySection.hidden = !fields.companyToggle.checked;
    if (companySection.hidden) {
        fields.company.setAttribute('required', '');
    } else {
        fields.company.removeAttribute('required');
        errorEls.company.textContent = '';
        fields.company.setAttribute('aria-invalid', 'false');
    }
    buildSummary();
});

function buildSummary(){
    const problems =[];
    if (!validateName()) problems.push('Name: '+ fields.name.validationMessage);
    if (!validateEmail()) problems.push('Email: '+ fields.email.validationMessage);
    if (!validatePhone()) problems.push('Phone: '+ fields.phone.validationMessage);
    if (!validateCompany()) problems.push('Company: '+ fields.company.validationMessage);
    // Repeated for email/password/phone/company
    
    if (problems.length) {
        summary.classList.remove('visually-hidden');
        summary.innerHTML = 'Please fix the following:<br>' + problems.join('<br>');
        } else {
            summary.classList.add('visually-hidden');
            summary.innerHTML = '';
            }
}



const DRAFT_KEY = 'ws5-draft';
function saveDraft(){
    const data = {
        name: fields.name.value,
        email: fields.email.value,
        phone: fields.phone.value,
        companyToggle: fields.companyToggle.checked,
        company: fields.company.value
    };
    localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
}




function restoreDraft(){
    const raw= localStorage.getItem(DRAFT_KEY);
    if (!raw) return;
    const d = JSON.parse(raw);
    fields.name.value = d.name || '';
    fields.email.value = d.email || '';
    fields.phone.value = d.phone || '';
    fields.companyToggle.checked = Boolean(d.companyToggle);
    companySection.hidden = !fields.companyToggle.checked;
    fields.company.value = d.company || '';
}
restoreDraft();


form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    buildSummary();
    if(!form.checkValidity()) return;
if(fields.hp.value){
    alert('Submission blocked due to bot detection');
    return;
}

const payload = {
    name: fields.name.value,
    email: fields.email.value,
    phone: fields.phone.value,
    company: fields.companyToggle.checked ? fields.company.value :'',
    time: new Date().toISOString()
};



const res= await
fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
    });
    const data = await res.json();
    alert('Submitted successfully. Demo ID: ' + data.id);
});