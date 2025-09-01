import { type FC } from 'react';

/**
 * How I can add a type from the types?
 */

/**
 * This data coming from backend
 * carsList.color -> colorAndType.type -> types
 */

const types = {
    1: 'micro',
    2: 'sedan',
    3: 'wagon',
};

const colorAndType = [
    {
        id: 1,
        color: 'yellow',
        type: 2,
    },
    {
        id: 2,
        color: 'blue',
        type: 1,
    },
    {
        id: 3,
        color: 'green',
        type: 3,
    },
];

const carsList = [
    {
        id: 1,
        number: 'AH0001AA',
        color: 1,
        description: 'My first car',
    },
    {
        id: 2,
        number: 'AH0002AA',
        color: 2,
        description: 'My second car',
    },
    {
        id: 3,
        number: 'AH0003AA',
        color: 3,
        description: 'My third car',
    },
];

/**
 * How I can add a type from the types?
 * carsList.color -> colorAndType.type -> types
 */

export const Cars: FC = () => {
    const readyList = carsList.reduce((acc, car) => {
        // find a color
        const foundColor = colorAndType.find((c) => c.id === car.color);

        return [...acc, { ...car, color: foundColor?.color }];
    }, []);

    return (
        <section>
            <h2>Part 3</h2>
            <h4>Cars list</h4>
            <blockquote>
                Working with data from different sources is a common task for a developers. Here we
                have 3 sources of data and we need to combine them to get the final result. Please
                fix the code to get the correct result.
            </blockquote>
            {readyList.map((car) => (
                <div key={car.number}>{JSON.stringify(car)}</div>
            ))}
        </section>
    );
};
