import axios from 'axios';

const Log = async (stack, level, packageName, message) => {

  try {

    await axios.post(

      'http://20.207.122.201/evaluation-service/logs',

      {
        stack,
        level,
        package: packageName,
        message
      },

      {
        headers: {
          Authorization: `Bearer YOUR_ACCESS_TOKEN`
        }
      }

    );

  } catch (error) {

  }
};

export default Log;