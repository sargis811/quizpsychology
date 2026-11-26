
const form = document.querySelector("form");
const result = document.querySelector("#result");
const body = document.querySelector("body")

form.addEventListener("submit", function (event) {
    let count = 0;
    event.preventDefault()
    for (let i = 1; i <= 6; i++) {
        const answ = form.querySelector(`input[name="q${i}"]:checked`);
        if (!answ) {
            result.textContent = "Խնդրում ենք պատասխանել բոլոր 6 հարցերին։";
            form.querySelector(`input[name="q${i}"]`).focus();
            body.scrollIntoView({ behavior: 'smooth' });
            return;
        }
        
        count += Number(answ.value);
    }
    
    let m;

    if (count <= 14) {
        m = ' Ցածր ռիսկ — սմարթֆոնի օգտագործումը վերահսկելի է \n և չի խաթարում առօրյա գործունեությունը։';
    } else if(count >= 15 && count <= 23) {
        m = 'Միջին ռիսկ — առկա են սովորութային կամ հուզական \n  կապվածության նշաններ. ցանկալի է կիրառել թվային հիգիենայի կանոններ։';
    } else{
        m = 'Բարձր ռիսկ (խնդրահարույց օգտագործում) — սմարթֆոնի \n  օգտագործումն ունի կախվածությանը բնորոշ արտահայտված դրսևորումներ և \n  կարող է բացասաբար ազդել քնի, ուսման, աշխատանքի կամ \n  հարաբերությունների վրա:'
    }

    result.textContent = `Ձեր միավորները՝ ${count}/36։ \n ${m} Սա ախտորոշում չէ։`;
    body.scrollIntoView({ behavior: 'smooth' });
});

form.addEventListener("change", function () {
    result.textContent = "";
});
