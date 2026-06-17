const experienceItems = document.getElementById('experienceItems');
const educationItems = document.getElementById('educationItems');
const skillsItems = document.getElementById('skillsItems');
const certificateItems = document.getElementById('certificateItems');
const generateBtn = document.getElementById('generateBtn');
const downloadBtn = document.getElementById('downloadBtn');

const cvPreview = document.getElementById('cvPreview');

const previewName = document.getElementById('previewName');
const previewRole = document.getElementById('previewRole');
const previewEmail = document.getElementById('previewEmail');
const previewPhone = document.getElementById('previewPhone');
const previewLocation = document.getElementById('previewLocation');
const previewLinkedIn = document.getElementById('previewLinkedIn');
const previewSummary = document.getElementById('previewSummary');
const previewExperience = document.getElementById('previewExperience');
const previewEducation = document.getElementById('previewEducation');
const previewSkills = document.getElementById('previewSkills');
const previewCertifications = document.getElementById('previewCertifications');
const previewExperienceSection = previewExperience.closest('.section-block');
const previewEducationSection = previewEducation.closest('.section-block');
const previewSkillsSection = previewSkills.closest('.section-block');
const previewCertificationsSection = previewCertifications.closest('.section-block');

const formValues = {
  fullName: document.getElementById('fullName'),
  email: document.getElementById('email'),
  phone: document.getElementById('phone'),
  city: document.getElementById('city'),
  linkedin: document.getElementById('linkedin'),
  currentRole: document.getElementById('currentRole'),
  summary: document.getElementById('summary'),
  certifications: document.getElementById('certifications'),
};

function createSectionItem(section) {
  const container = document.createElement('div');
  container.className = 'repeatable-item';
  let descriptionMarkup = '';

  if (section === 'experience') {
    descriptionMarkup = `
    <div class="field-row">
      <label>Description</label>
      <textarea class="item-description" rows="3" placeholder="Write achievements, responsibilities, or notable outcomes."></textarea>
    </div>`;
  }

  container.innerHTML = `
    <div class="item-row">
      <div>
        <label>Title / Degree</label>
        <input class="item-title" type="text" placeholder="Senior Product Manager / B.Tech Computer Science" />
      </div>
      <button class="remove-btn" type="button">Remove</button>
    </div>
    <div class="item-row">
      <div>
        <label>Organization / University</label>
        <input class="item-company" type="text" placeholder="Company or Institution" />
      </div>
      <div>
        <label>Dates</label>
        <input class="item-dates" type="text" placeholder="2021 - Present" />
      </div>
    </div>
    ${descriptionMarkup}
  `;

  const removeBtn = container.querySelector('.remove-btn');
  removeBtn.addEventListener('click', () => container.remove());

  if (section === 'experience') {
    experienceItems.appendChild(container);
  } else {
    educationItems.appendChild(container);
  }
}

function addDefaultSections() {
  if (!experienceItems.children.length) createSectionItem('experience');
  if (!educationItems.children.length) createSectionItem('education');
}

function getSectionValues(container) {
  return Array.from(container.children).map((item) => {
    const descriptionEl = item.querySelector('.item-description');
    return {
      title: item.querySelector('.item-title').value.trim(),
      company: item.querySelector('.item-company').value.trim(),
      dates: item.querySelector('.item-dates').value.trim(),
      description: descriptionEl ? descriptionEl.value.trim() : '',
    };
  }).filter((entry) => entry.title || entry.company || entry.description);
}

function createSkillItem() {
  const container = document.createElement('div');
  container.className = 'repeatable-item';
  container.innerHTML = `
    <div class="item-row">
      <div>
        <label>Skill</label>
        <input class="item-skill" type="text" placeholder="JavaScript" />
      </div>
      <button class="remove-btn" type="button">Remove</button>
    </div>
  `;

  const removeBtn = container.querySelector('.remove-btn');
  removeBtn.addEventListener('click', () => container.remove());
  skillsItems.appendChild(container);
}

function createCertificateItem() {
  const container = document.createElement('div');
  container.className = 'repeatable-item';
  container.innerHTML = `
    <div class="item-row">
      <div>
        <label>Certification</label>
        <input class="item-certificate" type="text" placeholder="AWS Certified" />
      </div>
      <button class="remove-btn" type="button">Remove</button>
    </div>
  `;

  const removeBtn = container.querySelector('.remove-btn');
  removeBtn.addEventListener('click', () => container.remove());
  certificateItems.appendChild(container);
}

function getSkillValues() {
  return Array.from(skillsItems.children)
    .map((item) => item.querySelector('.item-skill').value.trim())
    .filter(Boolean);
}

function getCertificateValues() {
  return Array.from(certificateItems.children)
    .map((item) => item.querySelector('.item-certificate').value.trim())
    .filter(Boolean);
}

function generateProfessionalSummary(data) {
  const experienceCount = getSectionValues(experienceItems).length;
  const skillsList = data.skills ? data.skills.split(',').map((skill) => skill.trim()).filter(Boolean) : [];
  const skillsText = skillsList.slice(0, 4).join(', ');
  const roleText = data.currentRole || 'dedicated professional';
  const cityText = data.city ? `based in ${data.city}` : '';

  if (data.summary.trim()) {
    return data.summary.trim();
  }

  const leadingPhrase = experienceCount
    ? `A results-oriented ${roleText} with ${experienceCount} relevant experience entries` 
    : `A motivated ${roleText}`;

  const skillPhrase = skillsText ? ` skilled in ${skillsText}` : '';
  const locationPhrase = cityText ? ` ${cityText}` : '';

  return `${leadingPhrase}${skillPhrase} delivering measurable impact in dynamic teams and high-growth environments.${locationPhrase}`;
}

function renderCV() {
  previewName.textContent = formValues.fullName.value.trim() || 'Your Name';
  previewRole.textContent = formValues.currentRole.value.trim() || 'Professional Title';
  previewEmail.textContent = formValues.email.value.trim() || 'email@example.com';
  previewPhone.textContent = formValues.phone.value.trim() || '+91 12345 67890';
  previewLocation.textContent = formValues.city.value.trim() || 'City, Country';
  previewLinkedIn.textContent = formValues.linkedin.value.trim() || 'linkedin.com/in/username';

  const summaryText = generateProfessionalSummary({
    currentRole: formValues.currentRole.value,
    summary: formValues.summary.value,
    skills: getSkillValues().join(', '),
    city: formValues.city.value,
  });
  previewSummary.textContent = summaryText;

  previewExperience.innerHTML = '';
  const experiences = getSectionValues(experienceItems);
  if (experiences.length) {
    previewExperienceSection?.classList.remove('hidden');
    experiences.forEach((item) => {
      const experienceBlock = document.createElement('div');
      experienceBlock.className = 'experience-entry';
      experienceBlock.innerHTML = `
        <p><strong>${item.title || 'Role / Title'}</strong></p>
        <p class="muted">${item.company || 'Organization'} · ${item.dates || 'Dates'}</p>
        <p>${item.description || 'Key responsibilities, achievements, or highlights go here.'}</p>
      `;
      previewExperience.appendChild(experienceBlock);
    });
  } else {
    previewExperienceSection?.classList.add('hidden');
  }

  previewEducation.innerHTML = '';
  const education = getSectionValues(educationItems);
  if (education.length) {
    previewEducationSection?.classList.remove('hidden');
    education.forEach((item) => {
      const educationBlock = document.createElement('div');
      educationBlock.className = 'education-entry';
      educationBlock.innerHTML = `
        <p><strong>${item.title || 'Degree / Certificate'}</strong></p>
        <p class="muted">${item.company || 'Institution'} · ${item.dates || 'Dates'}</p>
      `;
      previewEducation.appendChild(educationBlock);
    });
  } else {
    previewEducationSection?.classList.add('hidden');
  }

  const skillsText = getSkillValues().join(', ');
  const certificationsText = getCertificateValues().join(', ');

  if (skillsText) {
    previewSkills.textContent = skillsText;
    previewSkillsSection?.classList.remove('hidden');
  } else {
    previewSkillsSection?.classList.add('hidden');
  }

  if (certificationsText) {
    previewCertifications.textContent = certificationsText;
    previewCertificationsSection?.classList.remove('hidden');
  } else {
    previewCertificationsSection?.classList.add('hidden');
  }
}


function generatePdfDataUri() {
  const jsPDF = window.jspdf?.jsPDF || window.jsPDF;
  if (!jsPDF) {
    throw new Error('jsPDF library not available.');
  }

  return html2canvas(cvPreview, { scale: 2 }).then((canvas) => {
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    return pdf.output('datauristring');
  });
}

function downloadPDF() {
  generatePdfDataUri().then((dataUri) => {
    const link = document.createElement('a');
    link.href = dataUri;
    link.download = 'professional-cv.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }).catch((error) => {
    console.error('PDF generation failed:', error);
    alert('PDF generation failed. Please try again.');
  });
}

document.addEventListener('click', (event) => {
  if (event.target.matches('.add-btn')) {
    if (event.target.dataset.section === 'skill') {
      createSkillItem();
    } else if (event.target.dataset.section === 'certificate') {
      createCertificateItem();
    } else {
      createSectionItem(event.target.dataset.section);
    }
  }
});

generateBtn.addEventListener('click', (event) => {
  event.preventDefault();
  renderCV();
});

downloadBtn.addEventListener('click', (event) => {
  event.preventDefault();
  renderCV();
  downloadPDF();
});

renderCV();
