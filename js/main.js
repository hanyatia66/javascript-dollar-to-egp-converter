
function convertValue(){
        var dollar = document.getElementById("dollar").value;
        var result = document.getElementById("result");

        if(dollar==""){
                result.innerHTML = 'Enter value';
                
        }else if (isNaN(dollar)){
                result.innerHTML = "Enter Number Not Text";  
        }else if (dollar<0){
                result.innerHTML="Enter Positive Number";         
        } else if (dollar==0){
                 result.innerHTML = "Enter Rather Than Zero";          

        } else {result.innerHTML = dollar * 50 + "Egyption pound";
               
        }
        return false;
           

}