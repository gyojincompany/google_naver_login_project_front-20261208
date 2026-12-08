//구글이나 네이버에서 로그인 성공하면 이동되는 페이지

import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

//->이 페이지의 주된 업무->토큰 받아서 로컬 스토리지에 저장
function OAuthRedirect() {

    const [searchParams] = useSearchParams();
    // ? 파라미터 값 가져오기

    const navigate = useNavigate();

    useEffect(()=>{

        //파라미터에서 토큰 가져오기
        const token = searchParams.get("token");

        if(token) {
            localStorage.setItem("token",token);

            alert("소셜 로그인 성공!");

            navigate("/home",{replace:true});
        } else {
            alert("소셜 로그인 실패!");

            navigate("/",{replace:true});
        }

    },[searchParams, navigate])

    return (
        <div>
            <h2>소셜 로그인 처리 중입니다.</h2>
        </div>
    );
}

export default OAuthRedirect;