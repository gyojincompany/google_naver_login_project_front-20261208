import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

function Signup() {

    const navigate = useNavigate();

    const [form, setForm] = useState(
        {
            loginId : "",
            password : "",
            name : "",
            email : ""
        }

    );

    //입력값 변경
    const handleChange = (e) => {
        setForm(
            {
                ...form,
                [e.target.name] : e.target.value
            }
        )
    }

    //회원가입 처리
    const handleSignup = async () => {
        try {
            const res = await api.post(
                "/api/auth/signup", form
            );

            alert(res.data.message);

            //회원가입 성공 후 로그인 화면으로 이동
            navigate("/");

        } catch (err) {
            alert(
                err.res?.data?.message || "회원가입에 실패했습니다."
            );
        }
    }

    return (
        <div>
            <h2>회원가입</h2>
            아이디 :<input type="text" name="loginId" placeholder="아이디" value={form.loginId} onChange={handleChange} /><br />
            비밀번호 : <input type="password" name="password" placeholder="비밀번호" value={form.password} onChange={handleChange} /><br />
            이름 :<input type="text" name="name" placeholder="이름" value={form.name} onChange={handleChange} /><br />
            이메일 :<input type="email" name="email" placeholder="이메일" value={form.email} onChange={handleChange} /><br />
            <button onClick={handleSignup}>회원가입</button>
            <button onClick={()=>navigate("/")}>로그인 화면으로 가기</button>
        </div>
    );
}

export default Signup;