
// Get current date information for 2026
const now = new Date();
const currentYear = now.getFullYear(); // Will return 2026

// Function 1: Date of Birth -> Exact Age
function calculateAge() {
    const dobValue = document.getElementById('dobInput').value;
    if (!dobValue) return;

    const dob = new Date(dobValue);
    let age = currentYear - dob.getFullYear();
    const monthDiff = now.getMonth() - dob.getMonth();
    
    // Adjust age if birthday hasn't occurred yet this year

    if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < dob.getDate())) {
        age--;
    }

    document.getElementById('ageResult').innerText = `You are ${age} years old.`;
}

// Function 2: Age -> Estimated Birth Year
function calculateYear() {
    const ageValue = document.getElementById('ageInput').value;
    if (!ageValue) return;

    // A simple subtraction (assumes birthday has passed)
    const birthYear = currentYear - parseInt(ageValue);
    
    document.getElementById('yearResult').innerText = 
        `You were born in ${birthYear} (or ${birthYear - 1} if your birthday hasn't passed).`;
}
