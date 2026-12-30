import React from 'react';
import UpdateSkill from '../day6/UpdateSkill';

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
const UserProfile = () => {
  const [user, setUser] = React.useState(initialProfile);
  const [skill, setSkill] = React.useState<string>('');
  const [error, setError] = React.useState<string>('');
  const updateCity = (city: string) => {
    setUser((preObj) => ({
      ...preObj,
      address: { ...preObj.address, city },
    }));
  };

  const updateSkills = (skill: string) => {
    if (!skill.trim()) {
      return;
    }
    setUser((preObj) => {
      // find element exists or not

      const checkElement = preObj.skills.some(
        (ele) => ele.toLowerCase() === skill.toLowerCase(),
      );
      console.log('🚀 ~ updateSkills ~ checkElement:', checkElement);
      if (checkElement) {
        return { ...preObj };
      }
      return { ...preObj, skills: [...preObj.skills, skill] };
    });
  };
  console.log('🚀 ~ UserProfile ~ user:', user);

  const removeSkill = (removeSkill: string) => {
    setUser((previousObj) => {
      const filterUser = [...previousObj.skills].filter(
        (ele) => ele != removeSkill,
      );
      return { ...previousObj, skills: filterUser };
    });
  };

  const sendNotification = () => {
    setUser((previousObj) => ({
      ...previousObj,
      preferences: {
        ...previousObj.preferences,
        emailNotifications: !previousObj.preferences.emailNotifications,
      },
    }));
  };
  const toggleDarkMode = () => {
    setUser((previousObj) => ({
      ...previousObj,
      preferences: {
        ...previousObj.preferences,
        darkMode: !previousObj.preferences.darkMode,
      },
    }));
  };

  // adding skills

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
  return (
    <>
      {/* <div>
        <p>
          User Name : {user.name} <span> Email notification </span>
          <button onClick={() => sendNotification()}>
            {user.preferences.emailNotifications ? 'Disabled' : 'Enabled'}
          </button>
          Dark mode : {user.name} <span> Dark Mode </span>
          <button onClick={() => toggleDarkMode()}>
            {user.preferences.darkMode ? 'Disabled' : 'Enabled'}
          </button>
        </p>
        <div>
          <p>Reset Button</p> <button onClick={resetFilter}>Reset</button>
        </div>

        <button onClick={() => updateCity('Mumbai')}>Update city</button>
        <div>City name: {user.address.city}</div>
      </div>
      <div>
        <button onClick={() => updateSkills('Next.js')}>Update Skills</button>
        <div>
          Skills:{' '}
          {user.skills.map((ele) => (
            <div key={ele}>
              {ele},
              <button onClick={() => removeSkill(ele)}>Remove skill</button>
            </div>
          ))}
        </div>
        <p>Name : {user.name} </p>
        <input
          type="text"
          value={skill}
          name="addSkill"
          onKeyDown={handleKeyDown}
          onChange={(e) => onAddHandler(e)}
        />{' '}
        <button type="button" onClick={(e) => addSkills()}>
          Add Skill{' '}
        </button>
        <br />
        {user.skills.map((ele, index) => (
          <span key={ele} style={{ paddingRight: '10px' }}>
            {ele}
            <button
              onClick={() =>
                setUser((pre) => {
                  const filterSkill = pre.skills.filter((list) => list != ele);
                  return { ...pre, skills: filterSkill };
                })
              }
            >
              X
            </button>
          </span>
        ))}
        <span>total number : {user.skills.length}</span>
        <div>{error && <div>{error}</div>}</div>
      </div> */}

      <UpdateSkill />
    </>
  );
};
export default UserProfile;
