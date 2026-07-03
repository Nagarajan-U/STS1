function add_user(){
    if (!user){
        return "Error: No user provided.";
    }
    else{
        return "User " + user + " added successfully.";
    }
}

function remove_user(){
    if (!user){
        return "Error: No user provided.";
    }
    else{
        return "User " + user + " removed successfully.";
    }
}
function find_email(){
    if (!email){
        return "Error: No email provided.";
    }
    else{
        return "Email " + email + " found successfully.";
    }       
}

function find_id(){
    if (!id){
        return "Error: No ID provided.";
    }
    else{
        return "ID " + id + " found successfully.";
    }
}
