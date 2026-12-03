import { useState } from "react"

export default function Urlap(){
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        gender: '',
        skill: '',
        fruit: '',
        comment: ''
    })

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData(prevState => ({
            ...prevState,
            [name]: type === 'checkbox' ? checked : value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
    }

    return(
        <div className="form-container">
        <form action="#" method="post">

            <fieldset>
                <legend>Login</legend>
                <label className="label-block" htmlFor="username">Username*</label>
                <input type="text" id="username" name="username" onChange={handleChange}/>

                <label className="label-block" htmlFor="password">Password*</label>
                <input type="password" id="password" name="password" onChange={handleChange}/>
            </fieldset>

            <fieldset>
                <legend>Gender*</legend>
                <div className="inline-group">
                    <label><input type="radio" name="gender" value="male" onChange={handleChange}/> Male</label>
                    <label><input type="radio" name="gender" value="female" onChange={handleChange}/> Female</label>
                </div>
            </fieldset>

            <fieldset>
                <legend>Programming Skill</legend>
                <div className="inline-group">
                    <label><input type="checkbox" name="skill" value="java" onChange={handleChange}/> Java</label>
                    <label><input type="checkbox" name="skill" value="cpp" checked onChange={handleChange}/> C++</label>
                    <label><input type="checkbox" name="skill" value="csharp" onChange={handleChange}/> C#</label>
                </div>
            </fieldset>

            <fieldset>
                <legend>Fruit</legend>
                <label htmlFor="fruit">Choose a fruit: </label>
                <select id="fruit" name="fruit" onChange={handleChange}>
                    <option value="apple">Apple</option>
                    <option value="banana" selected>Banana</option>
                    <option value="orange">Orange</option>
                </select>
            </fieldset>

            <textarea name="comment" placeholder="Enter your comment here" onChange={handleChange}></textarea>

            <div className="button-group">
                <input type="submit" value="SEND" onClick={handleSubmit}/>
                <input type="reset" value="RESET"/>
            </div>

        </form>
    </div>
    )
}