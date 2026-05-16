import "./Register.css";

function Register() {
  return (
    <div className="register-page">
      <div className="register-box">
        <h1>რეგისტრაცია</h1>

        <input type="text" placeholder="სახელი" />
        <input type="text" placeholder="გვარი" />
        <input type="tel" placeholder="ტელეფონი" />
        <input type="email" placeholder="ელ-ფოსტა" />
        <input type="number" placeholder="კლასი" />
        <input
          type="text"
          placeholder="რეგიონი"
          list="regions"
        />

        <datalist id="regions">
          <option value="თბილისი" />
          <option value="ქვემო ქართლი" />
          <option value="შიდა ქართლი" />
          <option value="კახეთი" />
          <option value="იმერეთი" />
          <option value="აჭარა" />
          <option value="სამეგრელო" />
          <option value="გურია" />
          <option value="რაჭა-ლეჩხუმი" />
          <option value="სამცხე-ჯავახეთი" />
          <option value="მცხეთა-მთიანეთი" />
        </datalist>
        <input type="text" placeholder="მომხმარებლის სახელი (ნიკი)" />
        <input type="text" placeholder="მომხმარებლის პაროლი" />

        <button>რეგისტრაცია</button>
      </div>
    </div>
  );
}

export default Register;