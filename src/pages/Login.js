import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

function Login() {

    const navigate = useNavigate();

    const [loginId, setLoginId] = useState("");
    const [password, setPassword] = useState("");

    //일반 회원 로그인
    const handleLogin = async () => {
        try {
            const res = await api.post(
                "/api/auth/login",
                {
                    loginId :loginId,
                    password:password
                }
            )

            console.log(res.data.token);
            //로그인 성공시 백엔드에서 보내주는 토큰을 받아서 로컬스토리지에 저장
            localStorage.setItem(
                "token", res.data.token
            );

            alert("로그인 성공");
            navigate("/home");

        } catch(err) {
            alert(
                err.res?.data?.message || "로그인에 실패했습니다."
            );
        }
    }

    //구글 로그인
    const googleLogin = () => {
        window.location.href = 
            "http://localhost:8080/oauth2/authorization/google";
    };

    //네이버 로그인
    const naverLogin = () => {
        window.location.href = 
            "http://localhost:8080/oauth2/authorization/naver";
    }

    return (
        <div>
            <h2>로그인</h2>
            아이디 : <input type="text" placeholder="아이디" 
                value={loginId} onChange={(e)=>setLoginId(e.target.value)} /><br />
            비밀번호 : <input type="password" placeholder="비밀번호" 
                value={password} onChange={(e)=>setPassword(e.target.value)} /><br />
            <button onClick={handleLogin}>일반 회원 로그인</button>
            <hr />
            <button onClick={googleLogin}>Google 로그인</button><br />
            <button onClick={naverLogin}>Naver 로그인</button><br />
            <hr />
            <button onClick={()=>navigate("/signup")}>회원가입으로 바로가기</button>
        </div>
    );
}

export default Login;