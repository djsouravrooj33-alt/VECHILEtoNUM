export default {
  async fetch(request) {

    const headers = {
      "Access-Control-Allow-Origin": "*",
      "Content-Type": "application/json; charset=UTF-8"
    };

    const API_KEYS = [
      "amane_2320",
      "amane2320",
      "amane2321",
      "amane2322",
      "amane2323",
      "amane2324"
    ];

    const FILES = [
      "https://raw.githubusercontent.com/djsouravrooj33-alt/VECHILEtoNUM/main/AS01AC_mobiles.json",
      "https://raw.githubusercontent.com/djsouravrooj33-alt/VECHILEtoNUM/main/AS01AD_mobiles.json",
      "https://raw.githubusercontent.com/djsouravrooj33-alt/VECHILEtoNUM/main/AS01AE_mobiles%20(1).json",
      "https://raw.githubusercontent.com/djsouravrooj33-alt/VECHILEtoNUM/main/AS01HC_mobiles.json",
      "https://raw.githubusercontent.com/djsouravrooj33-alt/VECHILEtoNUM/main/AS01JC_mobiles.json",
      "https://raw.githubusercontent.com/djsouravrooj33-alt/VECHILEtoNUM/main/AS01KC_mobiles.json",
      "https://raw.githubusercontent.com/djsouravrooj33-alt/VECHILEtoNUM/main/ASO1AZ.json",
      "https://raw.githubusercontent.com/djsouravrooj33-alt/VECHILEtoNUM/main/ASO1VECHILE.json",
      "https://raw.githubusercontent.com/djsouravrooj33-alt/VECHILEtoNUM/main/MH_HITS_20260319_150727_part9.json",
      "https://raw.githubusercontent.com/djsouravrooj33-alt/VECHILEtoNUM/main/SK02T_mobiles.json",
      "https://raw.githubusercontent.com/djsouravrooj33-alt/VECHILEtoNUM/main/MZ01T_mobiles.json",
      "https://raw.githubusercontent.com/djsouravrooj33-alt/VECHILEtoNUM/main/MZ01H_mobiles.json",
      "https://raw.githubusercontent.com/djsouravrooj33-alt/VECHILEtoNUM/main/WB01AR_mobiles.json",
      "https://raw.githubusercontent.com/djsouravrooj33-alt/VECHILEtoNUM/main/WB01AH.json",
      "https://raw.githubusercontent.com/djsouravrooj33-alt/VECHILEtoNUM/main/UP11AA.json",
      "https://raw.githubusercontent.com/djsouravrooj33-alt/VECHILEtoNUM/main/WB01AS_mobiles.json",
      "https://raw.githubusercontent.com/djsouravrooj33-alt/VECHILEtoNUM/main/vechile%202320.json"
    ];

    try {

      const url = new URL(request.url);

      const q = url.searchParams.get("q");
      const userKey = url.searchParams.get("apikey");

      // API KEY CHECK
      if (!API_KEYS.includes(userKey)) {
        return new Response(
          JSON.stringify({
            status: false,
            message: "Invalid API Key, key need to dm @amane_loyal_me",
            developer: "@amane_friends"
          }, null, 2),
          {
            status: 401,
            headers
          }
        );
      }

      // QUERY CHECK
      if (!q) {
        return new Response(
          JSON.stringify({
            status: false,
            message: "Use: ?apikey=amane001&q=WB01AH1004",
            developer: "@amane_friends"
          }, null, 2),
          {
            status: 400,
            headers
          }
        );
      }

      const searchKey = q.trim().toLowerCase();

      // --------------------------------
      // SEARCH ALL 17 FILES
      // --------------------------------

      for (let i = 0; i < FILES.length; i++) {

        const jsonUrl = FILES[i];

        const res = await fetch(jsonUrl);

        if (!res.ok) {
          continue;
        }

        const data = await res.json();

        for (const key in data) {

          if (key.trim().toLowerCase() === searchKey) {

            return new Response(
              JSON.stringify({
                status: true,
                query: q,
                mobile: data[key],
                api_key: userKey,
                file: i + 1,
                developer: "@amane_friends"
              }, null, 2),
              {
                status: 200,
                headers
              }
            );

          }

        }

      }

      // --------------------------------
      // NOT FOUND
      // --------------------------------

      return new Response(
        JSON.stringify({
          status: false,
          query: q,
          message: "Vehicle not found",
          developer: "@amane_friends"
        }, null, 2),
        {
          status: 404,
          headers
        }
      );

    } catch (e) {

      return new Response(
        JSON.stringify({
          status: false,
          error: e.message,
          developer: "@amane_friends"
        }, null, 2),
        {
          status: 500,
          headers
        }
      );

    }

  }
};