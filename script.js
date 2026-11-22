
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

    if (count <= 13) {
        m = 'Ձեր պատասխաններում սննդի և մարմնի հետ կապված մտահոգությունները\n համեմատաբար քիչ են արտահայտված։ Շարունակեք ուշադրություն դարձնել Ձեր\n ինքնազգացողությանը։ Եթե դժվարություններ եք զգում, կարող եք դիմել մասնագետի՝\n անկախ ստացած միավորից։';
    } else if(count >= 14 && count <= 15) {
        m = 'Ձեր պատասխանները հուշում են սննդի կամ մարմնի հետ կապված որոշ լարվածության\n մասին։ Արժե ուշադրություն դարձնել՝ ինչպես են այդ մտքերն ու զգացումները ազդում Ձեր\n առօրյայի վրա։ Հոգեբանի հետ զրույցը կարող է օգնել ավելի լավ հասկանալ\n դժվարություններն ու աջակցություն ստանալ։';
    } else{
        m = '	Ձեր պատասխաններում սննդի, մարմնի կամ ուտելու հետ կապված դժվարություններն\n ավելի արտահայտված են։ Խորհուրդ ենք տալիս դիմել սննդային վարքի խանգարումների\n հետ աշխատող հոգեբանի կամ բժշկի՝ լրացուցիչ գնահատման համար։ Աջակցությունը\n կարող է օգնել, և պարտադիր չէ դժվարությունները միայնակ հաղթահարել։'
    }

    result.textContent = `Ձեր միավորները՝ ${count}/30։ \n ${m} Սա ախտորոշում չէ։`;
    body.scrollIntoView({ behavior: 'smooth' });
});

form.addEventListener("change", function () {
    result.textContent = "";
});
