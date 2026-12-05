const activityMultipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    very: 1.725,
    extra: 1.9,
};

export function calculateBMR(profile) {

    if (!profile) {
        return null;
    }

    const { weight, height, age, sex } = profile;

    if (
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        !Number.isFinite(age) ||
        weight <= 0 ||
        height <= 0 ||
        age < 18
    ) {
        return null;
    }

    const base = 10 * weight + 6.25 * height - 5 * age;

    if (sex === 'male') {
        return base + 5;
    }

    if (sex === 'female') {
        return base - 161;
    }

    return null;
}

export function calculateTDEE(profile) {
    const bmr = calculateBMR(profile);

    if (bmr === null || bmr <= 0) {
        return null;
    }

    const multiplier =
        activityMultipliers[profile.activityLevel];

    if (!Number.isFinite(multiplier)) {
        return null;
    }

    return bmr * multiplier;
}

export function calculateCalorieGoal(profile) {
    const tdee = calculateTDEE(profile);

    if (tdee === null) {
        return null;
    }

    let calorieGoal;

    switch (profile.goal) {
        case 'lose':
            calorieGoal = tdee - 300;
            break;

        case 'maintain':
            calorieGoal = tdee;
            break;

        case 'gain':
            calorieGoal = tdee + 300;
            break;

        default:
            return null;
    }

    if (calorieGoal < 1500) {
        return null;
    }

    return Math.round(calorieGoal);
}