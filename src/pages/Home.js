import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { useEffect, useState } from "react";

//로그인 성공한 사용자의 이름, 아이디, 메일, 로그인 제공자 출력하는 페이지
function Home() {

    const navigate = useNavigate();

    const [user, setUser] = useState(null);

    useEffect(()=>{
        const getUser = async () => {
            try {
                //현재 로그인 중인 사용자의 정보 반환
                const res = await api.get(
                    "/api/auth/me"
                );

                setUser(res.data);

            } catch(err) {
                alert("로그인이 필요합니다.");
                localStorage.removeItem("token");
                navigate("/");
            }
        };
        getUser();
    },[navigate]);

    

    const handleLogout = () => {
        localStorage.removeItem("token"); //토큰 삭제->로그 아웃
        alert("로그아웃 되었습니다.");
        navigate("/");
    }

    if (!user) {
        return <div>사용자 정보를 불러오는 중입니다...</div>;
    }

    return (
        <div>
            <h2>로그인 성공하셨습니다.</h2>
            <hr />
            아이디 : {user.loginId} <br />
            이름 : {user.name} <br />
            이메일 : {user.email} <br />
            로그인방식 : {user.provider} <br />
            <button onClick={handleLogout}>로그아웃</button>
        </div>
    )
}

export default Home;