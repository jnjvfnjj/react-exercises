import React from 'react';
import UserProfile from './UserProfile.jsx';

const user = {
    name: "Aida",
    age: 19,
    group: "FE-01"
};

export default function UserExample() {
    return (
        <div>
            {/* Using spread */}
            <UserProfile {...user} />
            {/* Using explicit props */}
            <UserProfile name={user.name} age={user.age} group={user.group} />
        </div>
    );
}
