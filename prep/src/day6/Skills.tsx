interface Props {
  skills: string[];
  removeSkills: (input: string) => void;
}
const Skills = ({ skills, removeSkills }: Props) => {
  return (
    <>
      {skills.map((ele) => (
        <span style={{ paddingRight: '10px' }} key={ele}>
          {ele}
          <button onClick={() => removeSkills(ele)}>X</button>
        </span>
      ))}
    </>
  );
};

export default Skills;
