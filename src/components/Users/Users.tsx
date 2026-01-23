import type { FC } from 'react';
import { useEffect, useState } from 'react';
import { faker } from '@faker-js/faker';

type User = {
    id: number;
    name: string;
    surname: string;
    job: string;
    company: string;
};

const initialData: User[] = [
    {
        id: 1,
        name: 'Mike',
        surname: 'Jonson',
        job: 'Front',
        company: 'Farrell, Wuckert and Bergnaum',
    },
    {
        id: 2,
        name: 'Patricia',
        surname: 'Lebsack',
        job: 'Chief Creative Technician',
        company: 'Cole, Anderson and Nikolaus',
    },
];

export const Users: FC = () => {
    const [users, setUsers] = useState(initialData);
    const [time, setTime] = useState(new Date().toLocaleString('ru'));

    // function to add a new user to the list
    const addUser = () => {
        const generateNewUser = () => ({
            id: Date.now(),
            name: faker.person.firstName(),
            surname: faker.person.lastName(),
            job: faker.person.jobTitle(),
            company: faker.company.name(),
        });

        const newUsers = [...users, generateNewUser()];
        setUsers(newUsers);
    };

    const resetUser = () => setUsers(initialData);

    // prepare user data for render
    const prepare = (el: User) => ({
        id: el.id,
        name: el.name,
        surname: el.surname,
        job: el.job,
        company: el.company,
        fullName: el.name + ' ' + el.surname,
        fullNameLength: (el.name + ' ' + el.surname).length,
    });

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date().toLocaleString('ru')), 1000);

        return () => clearInterval(timer);
    });

    return (
        <section>
            <h2>Part 2</h2>
            <h4>User list</h4>
            <blockquote>
                Here we will work with a list of users. Look carefully—we have several issues here.
                You need to find and fix them all.
            </blockquote>
            <div>Total: {users.length}</div>
            <button onClick={addUser}>Add user</button>
            <button onClick={resetUser}>Reset user</button>
            <br />
            <div className="cards">
                {users.map(prepare).map((user) => {
                    const backgroundColor = `hsl(${user.fullNameLength * 40}, 80%, 50%)`;

                    return (
                        <div
                            key={user.id}
                            className="card"
                            style={
                                {
                                    backgroundColor,
                                } as React.CSSProperties
                            }
                        >
                            <span className="nameLength">{user.fullNameLength}</span>
                            <h1 className="name">{user.fullName}</h1>
                            <div className="job">{user.company}</div>
                            {/* Job should always be on the bottom of the card */}
                            <h4 className="job">{user.job}</h4>
                        </div>
                    );
                })}
            </div>
            Time: {time}
        </section>
    );
};
