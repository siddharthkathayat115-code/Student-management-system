// Server-side validation. The frontend validates too, but the backend must
// never trust the browser, so every request body is checked here.

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_REGEX = /^[A-Za-z][A-Za-z\s.'-]{1,99}$/;
const PHONE_REGEX = /^[0-9+\-\s]{7,20}$/;
const COURSE_CODE_REGEX = /^[A-Za-z0-9-]{2,20}$/;

const str = (value) => (typeof value === "string" ? value.trim() : "");

const nameError = (v) =>
    !v ? "Name is required"
    : !NAME_REGEX.test(v) ? "Name must be 2 to 100 letters (spaces, . ' - allowed)"
    : null;

const emailError = (v) =>
    !v ? "Email is required"
    : !EMAIL_REGEX.test(v) ? "Please enter a valid email address"
    : null;

const passwordError = (v) =>
    !v ? "Password is required"
    : v.length < 6 ? "Password must be at least 6 characters"
    : v.length > 72 ? "Password must be 72 characters or fewer"
    : !/[A-Za-z]/.test(v) || !/\d/.test(v) ? "Password must contain at least one letter and one number"
    : null;

const phoneError = (v) =>
    v && !PHONE_REGEX.test(v) ? "Phone must be 7 to 20 digits (+, - and spaces allowed)" : null;

const roleError = (v) =>
    !["admin", "student"].includes(v) ? "Role must be admin or student" : null;

// Keep only the fields that failed
const collect = (checks) => {
    const errors = {};
    for (const [field, message] of Object.entries(checks)) {
        if (message) errors[field] = message;
    }
    return errors;
};

// Send 400 with the first message plus all field errors
const reject = (res, errors) =>
    res.status(400).json({ message: Object.values(errors)[0], errors });

export const validateRegister = (req, res, next) => {
    const body = req.body || {};
    const name = str(body.name);
    const email = str(body.email).toLowerCase();
    const role = str(body.role);
    const password = typeof body.password === "string" ? body.password : "";

    const errors = collect({
        name: nameError(name),
        email: emailError(email),
        password: passwordError(password),
        role: roleError(role)
    });
    if (Object.keys(errors).length) return reject(res, errors);

    req.body = { ...body, name, email, role, password };
    next();
};

export const validateLogin = (req, res, next) => {
    const body = req.body || {};
    const email = str(body.email).toLowerCase();
    const role = str(body.role);
    const password = typeof body.password === "string" ? body.password : "";

    const errors = collect({
        email: emailError(email),
        password: !password ? "Password is required" : null,
        role: roleError(role)
    });
    if (Object.keys(errors).length) return reject(res, errors);

    req.body = { ...body, email, role, password };
    next();
};

// Admin adds a student: name, email, password, optional phone
export const validateCreateStudent = (req, res, next) => {
    const body = req.body || {};
    const name = str(body.name);
    const email = str(body.email).toLowerCase();
    const phone = str(body.phone);
    const password = typeof body.password === "string" ? body.password : "";

    const errors = collect({
        name: nameError(name),
        email: emailError(email),
        password: passwordError(password),
        phone: phoneError(phone)
    });
    if (Object.keys(errors).length) return reject(res, errors);

    req.body = { name, email, phone, password };
    next();
};

// Admin edits a student: name, email, optional phone
export const validateUpdateStudent = (req, res, next) => {
    const body = req.body || {};
    const name = str(body.name);
    const email = str(body.email).toLowerCase();
    const phone = str(body.phone);

    const errors = collect({
        name: nameError(name),
        email: emailError(email),
        phone: phoneError(phone)
    });
    if (Object.keys(errors).length) return reject(res, errors);

    req.body = { name, email, phone };
    next();
};

// Admin adds or edits a course
export const validateCourse = (req, res, next) => {
    const body = req.body || {};
    const course_name = str(body.course_name);
    const course_code = str(body.course_code).toUpperCase();
    const description = str(body.description);

    const errors = collect({
        course_name:
            !course_name ? "Course name is required"
            : course_name.length < 2 || course_name.length > 150 ? "Course name must be 2 to 150 characters"
            : null,
        course_code:
            !course_code ? "Course code is required"
            : !COURSE_CODE_REGEX.test(course_code) ? "Course code must be 2 to 20 letters, numbers or -"
            : null,
        description: description.length > 1000 ? "Description must be 1000 characters or fewer" : null
    });
    if (Object.keys(errors).length) return reject(res, errors);

    req.body = { course_name, course_code, description };
    next();
};
