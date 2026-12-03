// To validate the data

function validateSchema(req, res, next) {
    
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    const { name, email, department, age } = req.body;

    const studentAge = Number(age);

    // Check data types and required fields
    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof department !== "string" ||
        age === undefined ||
        age === ""
    ) {
        return res.status(400).json({
            message: "Invalid Input"
        });
    }

    // Check values
    if (
        name.trim() === "" ||
        email.trim() === "" ||
        department.trim() === "" ||
        !Number.isInteger(studentAge) ||
        studentAge < 18 ||
        studentAge > 60
    ) {
        return res.status(400).json({
            message: "Invalid Input"
        });
    }

    // Convert age into number
    req.body.age = studentAge;

    next();
}

export default validateSchema;
