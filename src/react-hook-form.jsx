import {useForm} from "react-hook-form"
export default function Form(){
    const {
        register,
        handleSubmit,
        reset,
        formState:{
            errors
        }
    } = useForm()

    function onSubmitForm(dataForm){
        console.log(dataForm);
        alert("Form Submitted");
        reset()
    }
    return(
        <div style={{display:'flex', flexDirection:'column' ,justifyContent:'center',alignItems:'center',width:'500px',height:'500px'}}>
            <h1>Login Form</h1>
            <form onSubmit={handleSubmit(onSubmitForm)}>
                <div style={{display:"flex"}}>
                    <label style={{marginLeft:19}}>Email : </label>
                    <input {...register('email', {required:true})} type="email" name="email" />
                </div>
                    {
                        errors.email && errors.email.type === 'required' ? <p style={{color:'red'}}>Email is required</p> : null
                    }
                <div style={{display:"flex"}}>
                    <label>Password</label>
                    <input {...register('password', {required:true, minLength:3,})} type="password" name="password" />
                    </div>
                    {
                        errors.password && errors.password.type === 'required' ? <p style={{color:'red'}}>Password is required</p> : null
                    }
                    {
                        errors.password && errors.password.type === 'minLength' ? <p style={{color:'red'}}>Password Should be 3 character</p> : null
                    }
                <button>Submit</button>
            </form>
        </div>
    )
}

