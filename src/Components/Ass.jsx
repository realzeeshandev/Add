import "./Ass.css";

export default function Ass() {
  return (
    <div>
      <h1>My Resume</h1>
      <h1>Muhammad Zeeshan Khizar</h1>
      <h3>Professional Web Developer</h3>

      <img src="/image.jpg.jpeg" alt="profile" className="profile-img" />

      <ul>
        <li>
          <h2>About Me</h2>
          <p>
            I am a motivated and hardworking individual with a strong interest
            in technology and continuous learning. I am passionate about
            developing my technical and problem-solving skills while maintaining
            high standards of accuracy and professionalism in my work.
          </p>
        </li>

        <li>
          <h2>Education</h2>
          <ol>
            <li>
              Matric (2022) - Khair-un-Nisa Cambridge High School
            </li>
            <li>
              Intermediate (2024) - Superior Group of Colleges
            </li>
            <li>BSCS - Virtual University (Continue)</li>
          </ol>
        </li>

        <li>
          <h2>Work Experience</h2>
          <p>I have no work experience</p>
        </li>

        <li>
          <h2>Skills</h2>
          <ul>
            <li>Social Media Marketing</li>
            <li>Shopify</li>
          </ul>
        </li>

        <li>
          <h2>Hobbies</h2>
          <ul>
            <li>Playing Cricket</li>
            <li>Watching Movies</li>
          </ul>
        </li>

        <li>
          <h2>Contact</h2>
          <ul>
            <li>Mobile: +923167959059</li>
            <li>Email: zeeshankhizar838@gmail.com</li>
          </ul>
        </li>

        <li>
          <h2>Certificate</h2>
          <a href="/certificate.pdf" target="_blank" rel="noreferrer">
            See Certificate
          </a>
        </li>

        <li>
          <h2>Marksheet</h2>
          <table border="1">
            <thead>
              <tr>
                <th>Class</th>
                <th>Total</th>
                <th>Obtained</th>
                <th>Grade</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Matric</td>
                <td>1100</td>
                <td>940</td>
                <td>A+</td>
              </tr>
              <tr>
                <td>Intermediate</td>
                <td>1200</td>
                <td>838</td>
                <td>B</td>
              </tr>
            </tbody>
          </table>
        </li>

        <li>
          <h2>Rate My CV</h2>
          <input type="radio" name="rating" /> Excellent
          <input type="radio" name="rating" /> Good
          <input type="radio" name="rating" /> Much Better
          <input type="radio" name="rating" /> Average
        </li>

        <li>
          <h2>Feedback</h2>
          <textarea rows="6" cols="30"></textarea>
        </li>
      </ul>

      <h1>Thank You!</h1>
    </div>
  );
}