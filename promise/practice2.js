let myPromise = new Promise(function(resolve, reject) {

    let jobDone = true;

    if (jobDone) {
        resolve("Work completed ✅");
    } else {
        reject("Work failed ❌");
    }

});

// Consuming the promise
myPromise
  .then(function(result) {
      console.log(result);
  })
  .catch(function(error) {
      console.log(error);
  });
