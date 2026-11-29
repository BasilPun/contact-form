export function validateReq(data_input){
    const errors = []
    const validEmailFormat = ['html', 'text'];
    const validMetOption = ['school', 'work', 'other'];

    // only email format if mailing list option is chosen
    if(data_input['mailing-list'] == "yes" && !validEmailFormat.includes(data_input['email-format'])){
        errors.push("Invalid Email Format detected.");
    }

    // validate meeting type
    if(!validMetOption.includes(data_input.met)){
        errors.push("Please choose a valid meeting option.");
    }
    // extra: edge case. if other is selected and met-other is left empty.
    if(data_input.met == "other"){
        if(data_input['met-other'] == null){
            errors.push("How we met should not be null.");
        }
        else if(data_input['met-other'].trim() == ""){
            errors.push("Please enter how we met.");
        }
    }
    
    //check if first & last name exist before trimming
    if(data_input.fname == null || data_input.lname == null){
        errors.push("First or last name should not be null");
    }
    else if(data_input.fname.trim() == "" || data_input.lname.trim() == ""){
        errors.push("Please input a first & last name.");
    }

    return{
        isValid: errors.length === 0,
        errors
    };
}