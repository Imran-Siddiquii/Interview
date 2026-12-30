import React from 'react';
import SkillList from './Skills';
const initialProfile = {
  id: 1,
  name: 'Rahul Sharma',
  address: {
    city: 'Delhi',
    country: 'India',
  },
  skills: ['React', 'JavaScript'],
  preferences: {
    emailNotifications: true,
    darkMode: false,
  },
};

const UpdateSkill = () => {
  const [user, setUser] = React.useState(initialProfile);
  const [skill, setSkill] = React.useState<string>('');
  const [error, setError] = React.useState<string>('');

  const onAddHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSkill(e.target.value);
  };
  const addSkills = () => {
    const skillTrim = skill.trim();
    if (!skillTrim) {
      return setError('Please add the input');
    }

    const find = user.skills.some(
      (ele) => ele.toLowerCase() === skillTrim.toLowerCase(),
    );
    if (find) {
      return setError('This skill are already added, Please add new skills');
    }
    setUser((pre) => ({ ...pre, skills: [...pre.skills, skillTrim] }));
    setSkill('');
    setError('');
  };
  const resetFilter = () => {
    setUser(initialProfile);
    setError('');
    setSkill('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault(); // Prevents accidental form submission if inside a form
      addSkills();
    }
  };

  const clearSkills = () => {
    setUser((pre) => ({ ...pre, skills: [] }));
  };

  const removeSkills = (ele: string) => {
    setUser((pre) => {
      const filterSkill = pre.skills.filter((list) => list !== ele);
      return { ...pre, skills: filterSkill };
    });
  };
  return (
    <>
      <p>Name : {user.name} </p>
      <span>Skills : {user.skills.length}</span>
      <input
        type="text"
        value={skill}
        name="addSkill"
        onKeyDown={handleKeyDown}
        onChange={onAddHandler}
      />
      <button type="button" onClick={addSkills}>
        Add Skill{' '}
      </button>
      <br />
      {user.skills.length > 0 ? (
        <SkillList skills={user.skills} removeSkills={removeSkills} />
      ) : (
        <span> No skills added yet. Add your first skill above.</span>
      )}
      <button
        type="button"
        onClick={clearSkills}
        disabled={user.skills.length < 1}
      >
        Clear All{' '}
      </button>{' '}
      <button type="button" onClick={resetFilter}>
        resetFilter
      </button>
      <div>{error && <div>{error}</div>}</div>
    </>
  );
};

export default UpdateSkill;
