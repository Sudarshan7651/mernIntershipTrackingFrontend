const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000';
const defaultOptions = {
  headers: {
    'Content-Type': 'application/json',
  },
  credentials: 'include',
};

async function apiRequest(path, options) {
  let response;

  try {
    response = await fetch(`${API_BASE}${path}`, options);
  } catch (error) {
    throw new Error(error.message || 'Unable to connect to the server');
  }

  const contentType = response.headers.get('content-type');
  let body = {};

  if (contentType?.includes('application/json')) {
    body = await response.json();
  }

  if (!response.ok) {
    throw new Error(body.message || `Request failed with status ${response.status}`);
  }

  return body;
}

export async function currentUser() {
  return apiRequest('/auth/me', {
    ...defaultOptions,
    method: 'GET',
  });
}

export async function registerUser(name, email, password, collegeId, prn) {
  return apiRequest('/auth/register', {
    ...defaultOptions,
    method: 'POST',
    body: JSON.stringify({ name, email, password, collegeId, prn }),
  });
}

export async function loginUser(email, password) {
  return apiRequest('/auth/login', {
    ...defaultOptions,
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export async function logoutUser() {
  return apiRequest('/auth/logout', {
    ...defaultOptions,
    method: 'POST',
  });
}

export async function loginCollege(email, password) {
  return apiRequest('/college/login', {
    ...defaultOptions,
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export async function getAllColleges() {
  return apiRequest('/admin/colleges', {
    ...defaultOptions,
    method: 'GET',
  });
}

export async function getHodTeachers() {
  return apiRequest('/college/hods', {
    ...defaultOptions,
    method: 'GET',
  });
}

export async function getDepartments(collegeId) {
  return apiRequest(`/college/departments/${collegeId}`, {
    ...defaultOptions,
    method: 'GET',
  });
}

export async function addCollege(payload) {
  return apiRequest('/admin/addCollege', {
    ...defaultOptions,
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function deleteCollege(collegeId) {
  return apiRequest(`/admin/deleteCollege/${collegeId}`, {
    ...defaultOptions,
    method: 'DELETE',
  });
}

export async function addDepartment(payload) {
  return apiRequest('/college/addDepartment', {
    ...defaultOptions,
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function deleteDepartment(departmentId) {
  return apiRequest(`/college/deleteDepartment/${departmentId}`, {
    ...defaultOptions,
    method: 'DELETE',
  });
}

export async function pendingStudentsApprovals(collegeId) {
  return apiRequest(`/college/pending-approvals/${collegeId}`, {
    ...defaultOptions,
    method: 'GET',
  });
}

export async function handleApproveStudent(studentId) {
  return apiRequest(`/college/approveStudent/${studentId}`, {
    ...defaultOptions,
    method: 'GET',
  });
}

export async function applyforInternship(data) {
  // Handle FormData for file upload - don't set Content-Type header
  const isFormData = data instanceof FormData;
  const options = {
    credentials: 'include',
    method: 'POST',
    body: data,
  };
  
  if (!isFormData) {
    options.headers = {
      'Content-Type': 'application/json',
    };
  }
  
  return apiRequest('/student/applyInternship', options);
}

export async function alreadyApplied() {
  return apiRequest('/student/alreadyApplied', {
    ...defaultOptions,
    method: 'GET',
  });
}

export async function internshipDetails(){
  return apiRequest('/student/internshipDetails', {
    ...defaultOptions,
    method: 'GET',
  });
}

export async function courseAvailable(){
  return apiRequest('/student/courseAvailable', {
    ...defaultOptions,
    method: 'GET',
  });
}

export async function addcourse(courseId) {
  return apiRequest('/student/addCourse', {
    ...defaultOptions,
    method: 'POST',
    body: JSON.stringify({ courseId }),
  });
}

export async function pursuingcourse(){
  return apiRequest('/student/pursuingcourse', {
    ...defaultOptions,
    method: 'GET',
  });
}