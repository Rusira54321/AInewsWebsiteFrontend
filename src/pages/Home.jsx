import React, { useEffect, useState } from 'react';
import articledata from "./Article";
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home = () => {
  const [latestarticless, setLatestArticles] = useState([]);
  const [latestnews,setlatestnews] = useState([])
  useEffect(() => {
    // Step 1: Sort dates descending (latest first)
    const sortedDates = articledata
      .map(article => article.Createdat.split('T')[0])
      .sort((a, b) => new Date(b) - new Date(a));

    // Step 2: Get latest 5 dates
    const latestFiveDates = sortedDates.slice(0, 5);

    // Step 3: Filter articles matching latest 5 dates
    const latestarticles = articledata.filter(article =>
      latestFiveDates.includes(article.Createdat.split('T')[0])
    );
    const sinhalaMonths = [
      "ජනවාරි", "පෙබරවාරි", "මාර්තු", "අප්‍රේල්", "මැයි", "ජූනි",
      "ජූලි", "අගෝස්තු", "සැප්තැම්බර්", "ඔක්තෝබර්", "නොවැම්බර්", "දෙසැම්බර්"
    ];
    const formatToSinhala = (dateString) => {
      const date = new Date(dateString);
      const day = date.getDate();
      const month = sinhalaMonths[date.getMonth()];
      const year = date.getFullYear();
      return `${year} ${month} ${day}`;
    };
    const latestnews1 = articledata.sort((a,b)=> new Date(b.Createdat) - new Date(a.Createdat)).slice(0,16)
    const latestnews2 = latestnews1.map(article => ({
      ...article,
      Createdat: formatToSinhala(article.Createdat.split('T')[0])
    }
    ))
    setlatestnews(latestnews2)
    // Step 4: Sinhala month names map
    

    

    // Step 5: Format dates in Sinhala
    const formattedData = latestarticles.map(article => ({
      ...article,
      Createdat: formatToSinhala(article.Createdat)
    }));

    // Step 6: Sort by views
    const sortedByViews = formattedData.sort((a, b) => b.noOfViews - a.noOfViews);

    // Step 7: Take top 6
    setLatestArticles(sortedByViews.slice(0, 6));
  }, []);

  return (
    <motion.div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 py-8 px-2 sm:px-8"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
      <motion.div className="flex flex-col lg:flex-row w-full gap-8"
        initial="hidden" animate="visible" variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.15 } }
        }}>
        {/* Main Featured Article */}
        <motion.div
          className="flex flex-1 h-[420px] bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-2xl hover:scale-[1.015] transition-all duration-300"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex flex-col justify-between flex-[2] p-8">
            <div>
              <h1 className="text-3xl font-extrabold text-gray-800 mb-4 line-clamp-2 group-hover:text-blue-700 transition-colors duration-300">
                {latestarticless[0]?.title}
              </h1>
              <p className="mt-2 text-gray-700 text-base line-clamp-5 group-hover:text-gray-900 transition-colors duration-300">
                {latestarticless[0]?.summary?.split(" ").slice(0, 80).join(" ")}...
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.97 }}
              className="w-[140px] h-[38px] bg-blue-600 hover:bg-gradient-to-r hover:from-blue-600 hover:to-cyan-400 transition-all duration-300 text-white font-semibold rounded-lg shadow mt-6 cursor-pointer hover:scale-105 hover:shadow-xl"
            >
              තව කියවන්න
            </motion.button>
          </div>
          <div className="flex-1">
            <motion.img
              className="object-cover w-full h-full rounded-tr-xl rounded-br-xl group-hover:scale-105 transition-transform duration-300"
              src={latestarticless[0]?.image}
              alt={latestarticless[0]?.title}
              initial={{ scale: 0.98, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            />
          </div>
        </motion.div>
        {/* Trending Sidebar */}
        <motion.div
          className="w-full lg:w-[340px] h-[420px] bg-white rounded-xl shadow-lg px-5 py-6 flex flex-col"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <p className="font-bold text-lg text-blue-700 mb-3 border-b pb-2">ප්‍රවණතා පුවත්</p>
          <div className="overflow-y-auto flex-1">
            {latestarticless.slice(1, 6).map((article, index, arr) => (
              <motion.div
                className="mb-4 cursor-pointer rounded-lg px-2 py-1 transition-all duration-200 hover:bg-blue-50 hover:scale-[1.03] hover:shadow"
                key={index}
                whileHover={{ scale: 1.04, backgroundColor: '#e0f2fe' }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * index }}
              >
                <p className="font-medium text-gray-800 line-clamp-2 hover:text-blue-700 transition-colors duration-200">{article.title}</p>
                <p className="text-xs text-gray-500 mt-1">{article.Createdat}</p>
                {index !== arr.length - 1 && <hr className="my-3 border-gray-200" />}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
      {/* Latest News Grid */}
      <motion.div className="mt-12 mx-auto max-w-7xl"
        initial="hidden" animate="visible" variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.08 } }
        }}>
        <p className="font-bold text-2xl text-gray-800 mb-6">නවතම පුවත්</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7">
          {latestnews.map((article, index) => (
            <motion.div
              className="bg-white rounded-xl shadow-md hover:shadow-2xl hover:scale-[1.03] transition-all duration-300 p-4 flex flex-col h-full group border border-gray-100 cursor-pointer"
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              whileHover={{ scale: 1.04, boxShadow: '0 8px 32px 0 rgba(0,0,0,0.12)' }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.img
                className="h-40 w-full object-cover rounded-lg mb-3 group-hover:scale-110 transition-transform duration-300"
                src={article.image}
                alt={article.title}
                initial={{ scale: 0.97, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1 * index + 0.1 }}
              />
              <p className="text-xs text-blue-600 font-semibold mb-1 group-hover:text-cyan-600 transition-colors duration-200">{article.categories}</p>
              <h2 className="font-bold text-lg text-gray-900 mb-1 line-clamp-2 group-hover:text-blue-700 transition-colors duration-200">{article.title}</h2>
              <p className="text-[11px] text-gray-500 mb-2">{article.Createdat}</p>
              <p className="text-gray-700 text-sm mb-3 line-clamp-3 group-hover:text-gray-900 transition-colors duration-200">{article.summary.split(" ").slice(0, 20).join(" ")}...</p>
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.97 }}
                className="w-[110px] h-[30px] bg-blue-500 hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-400 transition-all duration-300 text-white text-sm font-medium rounded-md shadow mt-auto hover:scale-105 hover:shadow-xl"
              >
                තව කියවන්න
              </motion.button>
            </motion.div>
          ))}
        </div>
      </motion.div>
      <motion.div className='mt-10 ml-10 '
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}>
        <p className='font-bold text-2xl text-gray-800 mb-6'>වර්ග</p>
        <motion.div
          className='flex gap-4 flex-wrap'
          initial="hidden" animate="visible" variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.07 } }
          }}>
          <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.97 }}>
            <Link to={'/AI'}
              className='bg-blue-500 text-white px-4 py-1 rounded-md shadow hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-400 hover:scale-105 focus:scale-105 focus:ring-2 focus:ring-blue-300 transition-all duration-200 cursor-pointer outline-none text-center min-w-[90px]'
              tabIndex={0}
              aria-label='කෘත්‍රිම බුද්ධිය'
            >
              කෘත්‍රිම බුද්ධිය
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.97 }}>
            <Link to={'/Gadget'}
              className='bg-blue-500 text-white px-4 py-1 rounded-md shadow hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-400 hover:scale-105 focus:scale-105 focus:ring-2 focus:ring-blue-300 transition-all duration-200 cursor-pointer outline-none text-center min-w-[90px]'
              tabIndex={0}
              aria-label='ගැජට්'
            >
              ගැජට්
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.97 }}>
            <Link to={'/Phone'}
              className='bg-blue-500 text-white px-4 py-1 rounded-md shadow hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-400 hover:scale-105 focus:scale-105 focus:ring-2 focus:ring-blue-300 transition-all duration-200 cursor-pointer outline-none text-center min-w-[90px]'
              tabIndex={0}
              aria-label='ජංගම'
            >
              ජංගම
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.97 }}>
            <Link to={'/Software'}
              className='bg-blue-500 text-white px-4 py-1 rounded-md shadow hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-400 hover:scale-105 focus:scale-105 focus:ring-2 focus:ring-blue-300 transition-all duration-200 cursor-pointer outline-none text-center min-w-[90px]'
              tabIndex={0}
              aria-label='මෘදුකාංග'
            >
              මෘදුකාංග
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.97 }}>
            <Link to={'/invention'}
              className='bg-blue-500 text-white px-4 py-1 rounded-md shadow hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-400 hover:scale-105 focus:scale-105 focus:ring-2 focus:ring-blue-300 transition-all duration-200 cursor-pointer outline-none text-center min-w-[90px]'
              tabIndex={0}
              aria-label='නවෝත්පාදන'
            >
              නවෝත්පාදන
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.97 }}>
            <Link to={'/CyberSecurity'}
              className='bg-blue-500 text-white px-4 py-1 rounded-md shadow hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-400 hover:scale-105 focus:scale-105 focus:ring-2 focus:ring-blue-300 transition-all duration-200 cursor-pointer outline-none text-center min-w-[90px]'
              tabIndex={0}
              aria-label='සයිබර් ආරක්ෂාව'
            >
              සයිබර් ආරක්ෂාව
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.97 }}>
            <Link to={'/ComputerGames'}
              className='bg-blue-500 text-white px-4 py-1 rounded-md shadow hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-400 hover:scale-105 focus:scale-105 focus:ring-2 focus:ring-blue-300 transition-all duration-200 cursor-pointer outline-none text-center min-w-[90px]'
              tabIndex={0}
              aria-label='පරිගණක ක්‍රීඩා'
            >
              පරිගණක ක්‍රීඩා
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.97 }}>
            <Link to={'/Other'}
              className='bg-blue-500 text-white px-4 py-1 rounded-md shadow hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-400 hover:scale-105 focus:scale-105 focus:ring-2 focus:ring-blue-300 transition-all duration-200 cursor-pointer outline-none text-center min-w-[90px]'
              tabIndex={0}
              aria-label='වෙනත්'
            >
              වෙනත්
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
  </motion.div>
  );
};

export default Home;
