function loadReport(type) {
  const iframe = document.getElementById("reportFrame");
  const buttons = document.querySelectorAll(".menu button");

  // Remove active state from all buttons
  buttons.forEach(btn => btn.classList.remove("active"));

  let url = "";

  if (type === 'year') {
    url = "https://lookerstudio.google.com/embed/reporting/8bd7a5a1-ce5a-4970-b396-55f6276805b0/page/LtRkF";
    document.getElementById("yearBtn").classList.add("active");
  }
  else if (type === 'cgpa') {
    url = "https://lookerstudio.google.com/embed/reporting/8bd7a5a1-ce5a-4970-b396-55f6276805b0/page/p_aedr0jerzd";
    document.getElementById("cgpaBtn").classList.add("active");
  }
  else if (type === 'branch') {
    url = "https://lookerstudio.google.com/embed/reporting/8bd7a5a1-ce5a-4970-b396-55f6276805b0/page/p_jajgh5brzd";
    document.getElementById("branchBtn").classList.add("active");
  }
  else if (type === 'skills') {
    url = "https://lookerstudio.google.com/embed/reporting/8bd7a5a1-ce5a-4970-b396-55f6276805b0/page/p_z52t5kerzd";
    document.getElementById("skillsBtn").classList.add("active");
  }
  else if(type === 'average') {
    url= "https://lookerstudio.google.com/embed/reporting/8bd7a5a1-ce5a-4970-b396-55f6276805b0/page/p_hs5p08drzd";
    document.getElementById("averageBtn").classList.add("active");
  }
  else if(type === 'recruit') {
    url= "https://lookerstudio.google.com/embed/reporting/8bd7a5a1-ce5a-4970-b396-55f6276805b0/page/p_zaf9m9drzd";
    document.getElementById("recruitBtn").classList.add("active");
  }
  else if(type === 'role') {
    url= "https://lookerstudio.google.com/embed/reporting/8bd7a5a1-ce5a-4970-b396-55f6276805b0/page/p_vxmhjkerzd";
    document.getElementById("roleBtn").classList.add("active");
  }
  iframe.src = url;
}