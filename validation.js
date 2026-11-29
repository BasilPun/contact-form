export function validateReq(data_input){
    const errors = []
    const validEmailFormat = ['html', 'text'];
    const validMetOption = ['school', 'work', 'other'];

    // data_input.met
    if(!validEmailFormat.includes(data_input['email-format'])){
        errors.push("Invalid Email Format detected.");
    }

    //validate meeting type
    if(!validMetOption.includes(data_input.met)){
        errors.push("Please choose a valid meeting option.");
    }
    //edge case. if other is selected and met-other is left empty.
    if(data_input.met == "other" &&  data_input['met-other'].trim() == ""){
        errors.push("Please enter how we met.");
    }

    //first & last name are present
    if(data_input.fname.trim() == "" || data_input.lname.trim() == ""){
        errors.push("Please input a first & last name.");
    }

    return{
        isValid: errors.length === 0,
        errors
    };
}