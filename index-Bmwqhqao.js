(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const yv=""+new URL("Carapace_solid_shell-BcMetShu.msh",import.meta.url).href,bv="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAICAIAAACZNLboAAAB50lEQVR42mOIVlIbPCgOiJTV41TV49TUE9U00tTUs9XUkrR00rW0srU087XU83W0cvV0CvW0yvQ0KvQ1ioz0yo10ao00a421q0z16011Wky1ms10my30Oix0ui20O6z0e6z1Jljr9NkaTLTVm2qrO8nBaLqD/iwHvRlORnOcDBY46c1zNVrgajTdw6LXx67F37U1wK0t0L092L0j2LMz1LMrzKs7zLsnwqc3wrcvyq8/2n9CjP/EWP9JcUGT4wOnJAROTQielhQ8PTlkRmrozNSwWWlhszPC5mREzM0Mn5cVMT8nakFO1MLc6EV5MYsLYpYUxi4til1WFLe8OH5FacLKsoRV5YmrKxLXVCatrUpeV528viZlQ23qxrq0TfVpmxvStzRmbG3K2Nacub0la0dr9s62nF3tObs6cnd35u7pytvbnb+vJ39/b8HB/sKDE4oOTyw+MqnkyOSSo1NKjk0tPT6t7OT08pMzyk/NrDg9q+LM7Mqzc6rOza06P6/6wvyaiwtqLy2su7yo7srihqtLGq8tbby+rOnG8uabK1purWy9vartzur2u2s6hj1iGM0AoxlgNAOMZoDRDDCaAUYzwGgGGM0AoxlgNAOMZoDRDDCaAUYzwGgGGM0AoxlgNAOMZoDhjQCYYHOOuO/duQAAAABJRU5ErkJggg==",xv=""+new URL("Carapace_spines_and_tubercles-DrXuedOQ.msh",import.meta.url).href,Sv="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAICAIAAACZNLboAAABCUlEQVR42u3Ty0oCURwHYJ8m6k/OzLnMyZlxpqNZZmSFdBNTx9m0CGqTC1sYZFBRUEQLg4qKEkUoKiq6PFyvIfGD7xW+WDhEg2uYaiMUEVXiFMapYlKZU8RondG2QZvc2JCjW5Lq0qjbVsM2G8rcGWPNhLnrWE2Xt1xr37P2fHHos6OAHWhxotlxSpym+dmEOM+Ii4xoT/L2lLjMyqtpcZ2TNzl5NyNvZ9V9Xj3kVWfOfpxPdBdUp+D0Ck530e0tJfvLXn/Ff1r1nov+SzH5WgreSsH72vhHOfis6q+q/g71Ty31G6Vh8MUQAAEQAAEQAAEQAAEQAAEQAAEQAAEQAAEQAAEQAAH+tz8ZmjO4z4ez9QAAAABJRU5ErkJggg==",Mv=""+new URL("Corneas-lgWMI41j.msh",import.meta.url).href,Ev="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAICAIAAACZNLboAAAARElEQVR42u3TwQmAMAAEsC5QUZSDwu0/p67gUwlkhYzMvLJm+tjSPT3SM73SwCcNARBAAAQQAAEEQAABEEAABBCAf7sBdfk3N9m+XiUAAAAASUVORK5CYII=",wv=""+new URL("L_cheliped_cutter-CzXs_TmD.msh",import.meta.url).href,Tv="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAICAIAAACZNLboAAACKElEQVR42mOwUJKhP7JSkrVRlrNXkXNUkXdWVXBVU/RQU/RSV/LRUPbTUAnUVAnWUg3VUovQVo/SUY/R0YjT1UzU00rW00rV10430Mky0M0x1M0z0isw0ss11Soy1Ssw1yk21yuzMCizMCy3NKq0Nq6xNqq0Na2zNW6wNal3MG1yMG0BIifTNiezVleLTleLbleLHneL6a5GfZ4WEzwtl7nqTfG2XO6uN8/bdLmX8Xw/i1XeRkv9zdb4mq4IMF8WZLEoxHZViPmaEKsNoRYrwu3Xh1uvjrLbEGm7JcpmQ4z9lhj7bbF2c1KDtyY4b0103pTivjPJZVeKy84099VZQWuyg9YDUW7wurzQlYWRq4qi1hZHbSyOXFsas6I8YWNZ7Oby2O0VMVsr47ZWxW+oS9tTE7e/JuZwbfTBurgj9bFH62OPN8SebIw91pJ0oiXpaFvasfa0ox0ZxzozjndlHu/JOt6bc6S/4OiEwsOTio9OKjk+ufjklJJTU0tOTys9Nb381MzK07Mqz8yuOjun+uzcmnPzas/Prz2/sO7iorqLi+svA9HSxivLmq4sb766ouXqytZrq9qur+64sabjxrqum+u7b27oubWx99amvtub+29vmXBn68Q72yff3THl7s6p93ZNu797+v09M4YuYhjNAKMZYDQDjGaA0QwwmgFGM8BoBhjNAKMZYDQDjGaA0QwwmgFGM8BoBhjNAKMZYDQDjGaA4Z0BAKbveR6NdKeeAAAAAElFTkSuQmCC",Av=""+new URL("L_walking_leg_1-DEhpq_kZ.msh",import.meta.url).href,Rv="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAICAIAAACZNLboAAACJklEQVR42mOwVpIZEOSgJOOoLOOoKuOkJuOipuSppuStpuSqpeSupeqrpRarphaore6rpxajpRapq56irRWtr5msp5Wqr5VqoJNmpJVgopdjpJdvpJdtql1oqp9vrptkrV9mYVRiaVhqbVRhbVRlbVRkb15ra1xva1rrYN7kYNroaN7iZNbmZNbkat3patHibtXtbtHnbjHF3XSCp+UyV73J3lZLPAxm+VhM9reZ52exwsd4ib/5CiAjwHxBsN3sMKc1IearQ6zXh1quDrfdEG69OsphY6Ttliib9TGOW2Pst8XZL0gJ2JLgvCPRcWuyy7Zkt+2pbpvTvVZkB2/K9N2S5bcmN3RdXujqgvBVhZGrimPWlURvLIlaUZ6wrTRyc3ns5oq4rZVxm6sT19elba1N2laXvKM+eUdD6u6GlJ1NqfuaUne1ZOxrTT/YlnGwPXN/Z/aRzsyDXbkHevKO9OQd7Cs41F90eELR0YlFRycXH59Scmxq2YlpZSeml5+YUXlyZuWpWVVnZledmVN9dm7N2Xm15+bXnV9Yd3FR3aXF9ZeWNFxe2nh5WfOV5c1XV7RcXdl6bVXb9dUd19d03ljXdXN9980NPbc29t7a1Hd7c//tLRPubJ14d9vku9sn39s55d7Oqfd3Tx/SiGE0A4xmgNEMMJoBRjPAaAYYzQCjGWA0A4xmgNEMMJoBRjPAaAYYzQCjGWA0A4xmgNEMMJoBhncGAAB7PHZmOMHvbQAAAABJRU5ErkJggg==",Cv=""+new URL("L_walking_leg_2-CnPIF9mZ.msh",import.meta.url).href,Pv="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAICAIAAACZNLboAAACIUlEQVR42u3TC08ScQAAcD+Iq3YZJfEobsdDugIc3RgIFjrCYSKdr5CACRKigAT5QEHCR1FUMyMK8Q4QiYjCGst02TLN1LSvEt+i1f7b7yv8qvhQ9V8hgKqFJ48Ja46LTp0QUSAJBZJSIDEVwqiQlAo1nK1R0E430ilXGBQN/UwbvVZHr+1gULsrmDScRe1i0W7CDCOLYUCoZoRp5ND0PKaVe97CO6dHYTuf5eCz7CjsRGEXijgFsEeAeAXIcD3bJ2L7xMiYmOuvwLgBjBuUcEMSXhSD70nrZmXsiIwTaeA9ktfFZMiCghOXc+KNHEKBRJsFhBJJNPHJZt6iCiVVfEKNkmo003JhqVWY1VzMXr80j8vTWvFKe30Kx5ZxLIdfznVKYnplUn91sbeJMCgTRlXSdI0wq1JmFdmnJi0tcZs23a9J21oz9raK7ICWcHa+HtTmh3QFZ3vBfeOdW1ccxouejjferre+7uJIT2mk5/2ovjTeu+o3rE7cKk2aPgRMH4Pm8pS5HOorhy3laeunGevabP/anG39/u3PD+wbkYGNh471qONLdHDz8dDmE9fXp85v866tZ66tBff358PbMc/2izs7ce/OS9+PV3d3E6O7ybGfS+N7hH+PnNhPTe6nAweZ4MHy1K9s6HAlfJgLH+Wnj/Izvwtz/7QqEAAEAAFAABAABAABQAAQAAQAAUAAEAAEAAFAABAABAABQID/O8AfZhF2BvG4Ul4AAAAASUVORK5CYII=",Lv=""+new URL("L_walking_leg_3-Cp6R6e7O.msh",import.meta.url).href,Iv="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAICAIAAACZNLboAAACIElEQVR42u3T7U5SYQAAYC+EX1hOTngIBDx8hHKUmDMDJ2EQGeoRodQdPpIYCARCBAgSFpnVmKWASAhCCLHQlYtMtzLT1LRbibtotXd7buGp4xAJfwW/pp6AniegDTXE9kZiB4kogIhC6Fw3ROwl1feRSBJyoxhuGIIg7AKEkSEMJmEUkpoCq6hNGJ08SoNxGqxmknEGBW9pGubAdxGqgXVRx6FqL9HMHJqF22zh0a08Ot7OdLQxnDUo040ypwTMhwLEexnxCZFpIRLoRIKd7CUBHO5ix4RwpJsdEvHmRNzEleaomBUTtSz2sOI9yLwUTfcykhLO6jUkJeVm+jgpWWtWxs3c4KUV/JyiNd/ftoBdzSvR9QH++iBaHOwoYoKiSrhyW5zXdCVHJYlxaRy/vqyVp7SylE6e1suzBnncqFybUGSMN3P3+vOmW3mzMm1VFSwDBetQwYaV7YNlO1Z2DJecIyWXuuIaee/WVB5oNj2aivfOhm9swz++5R/bDOAfgtqPM7qtkO7TI/3nsL46a6g+mahGjNWnpu0505dnpu15885z886Lyd2Xk7tR69eo9duCbe+Vbe+1/fvi/f0lx37M+SM+dZBwHSy7D5OewxXPzzfeo7TvaNV/nJk+zgZO1oInuZlf+dDp2/BpIXxWnD0rPf79LvJPqwMBQAAQAAQAAUAAEAAEAAFAABAABAABQAAQAAQAAUAAEAAE+L8D/AHfn3Y2RX4oOAAAAABJRU5ErkJggg==",Dv=""+new URL("R_cheliped_crusher-Bt_aUQ-k.msh",import.meta.url).href,Nv="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAICAIAAACZNLboAAACJklEQVR42u3TeU+ScQAAYD9IanLIFYIv18uVSKECDc2hAnHoSJgUutBAFAFBCSMThkEntkwokFuU6h/X5CizS8sr6qvUp2ir/bbnKzx1MOLM38dC1HOQ9edRDTx0Ax/deLG5sQNztgvbJMI2XcIhJHhEDx7ZS0BKz6H6iSg5EX2lBa0iNWvImCEyRtuKHYawegpuhIK7RsUbafhROmGMQTDBRDNMMjPJFlarlQ3Z2NAMB7JzISeX6uDRXDzaHI/m5tM8fJr3An1BwPAJYF8nfF8ABbrofiEcFbSERHC0k7QipkZFlIiEGRdDa930hIQeuwxHpOznUk5cyliXsjJ9zMQANzPATsu5OTmnoGBnlW2FP9RtUa24qGkvDrXntR1bWkFeJyzohcmRnqyhO329N2mUJkf702N9qRuytEmWGlfkx2Uxy2DOrNywKDcnlQWremtKk7brtqcV2zbljk3x1q4q2ZUlp6o8qy67NFX3YGVeW/Vcrdwarnp11QV92Weo+gylRWN5aWzHbyoFTKXgRGl5orx8sxIyvwub34ctuw8mdx9aPzya2ns8vffE9jEy82nF/vmp/cszx9dVx/6qc39t9iDqOoi5v72Y+/5y/jDuOUx4j9a9R6nbx2nfcebOSXbxJHf3NL90uuH/UQjUNoO1YrD26t7P16Ffb8L/tDoQAAQAAUAAEAAEAAFAABAABAABQAAQAAQAAUAAEAAEAAFAgP87wG8U8XF+AaQ9JgAAAABJRU5ErkJggg==",Fv=""+new URL("R_walking_leg_1-TzJU7gA1.msh",import.meta.url).href,Uv="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAICAIAAACZNLboAAACIUlEQVR42u3T+VIScQAAYB+Ev7ZRYofLzY1F3AkQMScIpiI8QlGQIEoITC5BQPBABQ21QxrKUNS4EUrIoaYiumws0zS1V8m3aGp+M98rfFUsiPBXsCEC5xSBU03g1pyAGk9DPBLUBEPNMCSEoVZitZBCFFGIl6g1ChjuhWElGVZQST10kppGVdVSes+QbyFUPULVomQ9StMxKPIG+h2s1sikd7FRMwuxsRALjthxdAivs3Dq3GzUxUE9XNTLZYzyGONNJ5gTzViQj/pbsEALc5FPn73AjJynLQgYYcHZ0MX6VQESETGWRVhUjCVFaEjCSVxGY1fqUxJsTYonpQ3xtnOpNjzbjsdl3IyMvd7JfqwU5+SN+W5uVsHPK/gFJS+tFsZuiLIaYVorjupaE32SuP5qUi+NG9rjxo5Ef8eKSZ4ZuJY2yVLWrpylM2eVJx2qF4PdRbt8w9FTcCqKLuWmW1kcVr30XN/0qksjmtKopjSmLfluln2aV5N9r6f07/y6N4Hbb6cN72cM5bvGcrC/PDdQmTdV7pk/3DdXHlg+PrR+WrB9Dtm+PBrcCtu3wo6vTxzbi0PbT53fIs7vS66dZfdOdPjHimd31bu7NrL3bGwvNv4z4dtPTuynJg/SUwcZ/69s4HB9+jA3c5QPHj0PHm/MHhfmfhfn/2lVIAAIAAKAACAACAACgAAgAAgAAoAAIAAIAAKAACAACAACgAD/d4A/L6dzrtG4J64AAAAASUVORK5CYII=",Ov=""+new URL("R_walking_leg_2-T3Vzh6NQ.msh",import.meta.url).href,kv="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAICAIAAACZNLboAAACJUlEQVR42u3T+05ScQAAYB+Evw6FcHIk5OEinkFnAnMaxYCBFGJAZiAGKRdv3CnBuJRoVmJZKgqOS9ih4GRraK1RdtNM03iVeotW+23fK3wNPIj0V5yFSBiZhJ0kYRSSkAIJGyERFRLRyGKYfA6GFLQTslNUFUzrgWE9DF+BYRmTcpHRqG+mmuj0PkZTLwIPMOkWJt2MwFaEbmE3GXin7RyGndOsFSC2NuYYjznedsaFtnhQxMtHfALEL0ACGBLEWD4hKyTkhITsKTEnKmbHOtjxDu6iiJHo5KbE9GQXa7GTNS9pXelqWTrPTktYKSlnWdqaVAjSck5GzssruBklWlDyct1ooRstqtGcRrBxiY9r+AsGKa7FSpcxXN9e0gvLhvZcv2TNJMsaL2TMstR1ZXZQvm5RZq2q/A1VfkhdGFavOnoLdk3RoSk6e16MaPBRbc7Vh0/oSi592a0j3LqKx7DpNVT8V4lAPxG8Rtwyvpo0bYYGiLB5O2x8HbFsRQbfRK3VmLUaH6reHd6atm0nbG9n7O9mHe//mHPW7jtrD0Y+PBytzY99TI7vLEzsPHJ9euz6/MT95an765Ln27J3d8W3m/LvrQb21oLf0zf3M5P766Ef2fBBbuogf/uwEDl8Fv1ZjB1txI+e3znGp49LiV8vZ+rl2XrlXp2Y+3c1gAAgAAgAAoAAIAAIAAKAACAACAACgAAgAAgAAoAAIAAIAAL83wF+A8hUen5P6lihAAAAAElFTkSuQmCC",Bv=""+new URL("R_walking_leg_3-CekuEM1g.msh",import.meta.url).href,zv="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAICAIAAACZNLboAAACJ0lEQVR42u3TjU4ScQAAcB+EapGh3eqSywM6QIQCRliokUyHggMRpAITBCUEUjGUQAYpC2sQUz7EAI9UCLEyszWyL83U1Fept2i1//Z7hV8FnUj4K5hnCHWVhPqzBA6JwCWd4Fad5FWf4p07zYeIDRCxCSIKL1SJ4MpmmKiAIBUE3URI7TXVahjSwnAX+bwchXoQWI/AWgqkR+FeCtyNkY00pJ9WY8TIBgZioSP3GZeszFobE7WzUEc9OvIHBx29QrXyaS4ubYxHd/NpXj41wK+dFGBR7kW/EAsLkFADNSKkhG7Qk0JkTkSJNGKxJlq0mTHTwk6JqSkxlr51OSGpy0joqVZWtpWJtzEzUlZOysI72GFl47KMvdzJwRXcrFJQUF7Fu6/FtWJccz3XI0rebZnXSRK9bbE+6cK9tpRBmjZK4yZ5tr990dSBm2W5AVnOIk8PqVasnUtDirxNkbcrC46uokO5OqxaHVEXnZqSU/NmTF1y3V4bv1Oa0L1269Y8+nWPbsOrf+szvPP1rfsNGwHj+8emzSnT5rT5Q3CgHDR/fDJYDg2WZyyfnlq2nlm3wtbPEduX57avUfu3qP37rGN77sF2bHgnPrqTcP5IOnfnH+4uuH6+GN9LT+xl3PvZR/uLngPce5Cb/PXSd7jkP1wJHOUDR4Wp41fTx8Xgv6sCBAABQAAQAAQAAUAAEAAEAAFAABAABAABQAAQAAQAAUAAEOD/DvAbX+R5PvRtjcwAAAAASUVORK5CYII=",Hv=""+new URL("Rostrum_mouthparts_and_antennae-geTLTpvQ.msh",import.meta.url).href,Gv="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAICAIAAACZNLboAAABIklEQVR42u3TW0vCUBwAcD9L0IgTDhwdWejgbG6eLZF1gYIubNMmdqOHRfMyzaK3oKcg6M2HZk7XNOjBLCs/WX6KoPjD7yv8YhVu7k87wcjBC1U8X8dMPcl4PNPk0cUyaqVQK40uBXQlsI4kXBP2TBHOZyhxKampxFPJTZZ/kBOP0qKfifsK61P2aUZjA43r5hK9HNfPc2Eeh/pSpONoDQ/Wk8MNPthM3+7p7W35ztCDHfHe0tvmyssuGRrSqyGODPJmkrEljgvie1H62M9MbHlSUj7L2a8D+n1Ip0fq9Fgbna4OnK2Oa3Rcs1uxgmqhVyv2PTts2M+NUtQsg98RgwAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkCA/+0HVVY6512jD9QAAAAASUVORK5CYII=",Vv=""+new URL("Ventral_plates_and_tucked_P5-BSwaqv29.msh",import.meta.url).href,Wv="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAICAIAAACZNLboAAAAjklEQVR42u3TaQ7BQABA4d5blNgqKGL/Z43Sij2WcghL2zGdRq/iHHjJO8L7tFs/QX/YfZB8DPXnSPfGKX+S9qYZ38oGs1wwzwu7IBxDLIqvZUmuynJdkRsz3FbDXU3t6+rQUMdmdGpF5/bb7cSXbnztfW8aKwAAAAQAABAAAEAAAAABAAAEAAAQAH4bwAe7BP2aGPSsYAAAAABJRU5ErkJggg==",Xv=""+new URL("base_motor_holder_so101_v1-Bc4aOhyN.stl",import.meta.url).href,jv=""+new URL("base_so101_v2-9vvbk-vW.stl",import.meta.url).href,qv=""+new URL("motor_holder_so101_base_v1-CypGZORh.stl",import.meta.url).href,Yv=""+new URL("motor_holder_so101_wrist_v1-NZkb7-58.stl",import.meta.url).href,Kv=""+new URL("moving_jaw_so101_gripper_part0_v1-BkgM2MZx.stl",import.meta.url).href,$v=""+new URL("moving_jaw_so101_gripper_part1_v1-nPxAuNkv.stl",import.meta.url).href,Zv=""+new URL("moving_jaw_so101_gripper_v1-BPofHIrj.stl",import.meta.url).href,Jv=""+new URL("moving_jaw_so101_v1-N19jEu5i.stl",import.meta.url).href,Qv=""+new URL("rotation_pitch_so101_v1-6HCTJsfh.stl",import.meta.url).href,e1=""+new URL("sts3215_03a_no_horn_v1-Bi7JD3LZ.stl",import.meta.url).href,t1=""+new URL("sts3215_03a_v1-O8ZSxjgJ.stl",import.meta.url).href,n1=""+new URL("under_arm_so101_v1-CQum_pFe.stl",import.meta.url).href,i1=""+new URL("upper_arm_so101_v1-dLsf2FrX.stl",import.meta.url).href,r1=""+new URL("waveshare_mounting_plate_so101_v2-B5U-1x1Y.stl",import.meta.url).href,s1=""+new URL("wrist_roll_follower_so101_camera_mount-DBN90SP6.stl",import.meta.url).href,a1=""+new URL("wrist_roll_follower_so101_gripper_part0_v1-C7iwcaCM.stl",import.meta.url).href,o1=""+new URL("wrist_roll_follower_so101_v1-VovIaqy-.stl",import.meta.url).href,l1=""+new URL("wrist_roll_pitch_so101_v2-s8VT16PI.stl",import.meta.url).href,c1="modulepreload",u1=function(i,e){return new URL(i,e).href},lh={},h1=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let d=function(f){return Promise.all(f.map(m=>Promise.resolve(m).then(_=>({status:"fulfilled",value:_}),_=>({status:"rejected",reason:_}))))};const o=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),h=c?.nonce||c?.getAttribute("nonce");r=d(t.map(f=>{if(f=u1(f,n),f in lh)return;lh[f]=!0;const m=f.endsWith(".css"),_=m?'[rel="stylesheet"]':"";if(n)for(let x=o.length-1;x>=0;x--){const w=o[x];if(w.href===f&&(!m||w.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${_}`))return;const v=document.createElement("link");if(v.rel=m?"stylesheet":c1,m||(v.as="script"),v.crossOrigin="",v.href=f,h&&v.setAttribute("nonce",h),document.head.appendChild(v),m)return new Promise((x,w)=>{v.addEventListener("load",x),v.addEventListener("error",()=>w(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(o){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=o,window.dispatchEvent(c),!c.defaultPrevented)throw o}return r.then(o=>{for(const c of o||[])c.status==="rejected"&&s(c.reason);return e().catch(s)})};var d1=(async function(i={}){var e,t=i,n=typeof window=="object",r=typeof WorkerGlobalScope<"u",s=typeof process=="object"&&process.versions?.node&&process.type!="renderer",o=!n&&!s&&!r;if(s){const{createRequire:a}=await h1(async()=>{const{createRequire:l}=await Promise.resolve().then(()=>LT);return{createRequire:l}},void 0,import.meta.url);var c=a(import.meta.url)}var h="./this.program",d=(a,l)=>{throw l},f=import.meta.url,m="";function _(a){return t.locateFile?t.locateFile(a,m):m+a}var v,x;if(s){if(!(typeof process=="object"&&process.versions?.node&&process.type!="renderer"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");var w=process.versions.node,g=w.split(".").slice(0,3);if(g=g[0]*1e4+g[1]*100+g[2].split("-")[0]*1,g<16e4)throw new Error("This emscripten-generated code requires node v16.0.0 (detected v"+w+")");var b=c("fs");f.startsWith("file:")&&(m=c("path").dirname(c("url").fileURLToPath(f))+"/"),x=l=>{l=M(l)?new URL(l):l;var u=b.readFileSync(l);return A(Buffer.isBuffer(u)),u},v=async(l,u=!0)=>{l=M(l)?new URL(l):l;var p=b.readFileSync(l,u?void 0:"utf8");return A(u?Buffer.isBuffer(p):typeof p=="string"),p},process.argv.length>1&&(h=process.argv[1].replace(/\\/g,"/")),process.argv.slice(2),d=(l,u)=>{throw process.exitCode=l,u}}else if(o){if(typeof process=="object"&&process.versions?.node&&process.type!="renderer"||typeof window=="object"||typeof WorkerGlobalScope<"u")throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)")}else if(n||r){try{m=new URL(".",f).href}catch{}if(!(typeof window=="object"||typeof WorkerGlobalScope<"u"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");r&&(x=a=>{var l=new XMLHttpRequest;return l.open("GET",a,!1),l.responseType="arraybuffer",l.send(null),new Uint8Array(l.response)}),v=async a=>{if(M(a))return new Promise((u,p)=>{var y=new XMLHttpRequest;y.open("GET",a,!0),y.responseType="arraybuffer",y.onload=()=>{if(y.status==200||y.status==0&&y.response){u(y.response);return}p(y.status)},y.onerror=p,y.send(null)});var l=await fetch(a,{credentials:"same-origin"});if(l.ok)return l.arrayBuffer();throw new Error(l.status+" : "+l.url)}}else throw new Error("environment detection error");var I=console.log.bind(console),F=console.error.bind(console);A(!o,"shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");var D;typeof WebAssembly!="object"&&F("no native wasm support detected");var U=!1;function A(a,l){a||at("Assertion failed"+(l?": "+l:""))}var M=a=>a.startsWith("file://");function C(){var a=$o();A((a&3)==0),a==0&&(a+=4),Le[a>>2]=34821223,Le[a+4>>2]=2310721022,Le[0]=1668509029}function H(){if(!U){var a=$o();a==0&&(a+=4);var l=Le[a>>2],u=Le[a+4>>2];(l!=34821223||u!=2310721022)&&at(`Stack overflow! Stack cookie has been overwritten at ${W(a)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${W(u)} ${W(l)}`),Le[0]!=1668509029&&at("Runtime error: The application has corrupted its heap memory area (address zero)!")}}class N extends Error{}class q extends N{}class Y extends N{constructor(l){super(l),this.excPtr=l;const u=qu(l);this.name=u[0],this.message=u[1]}}(()=>{var a=new Int16Array(1),l=new Int8Array(a.buffer);if(a[0]=25459,l[0]!==115||l[1]!==99)throw"Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)"})();function ie(a){Object.getOwnPropertyDescriptor(t,a)||Object.defineProperty(t,a,{configurable:!0,set(){at(`Attempt to set \`Module.${a}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`)}})}function B(a){return()=>A(!1,`call to '${a}' via reference taken before Wasm module initialization`)}function ne(a){Object.getOwnPropertyDescriptor(t,a)&&at(`\`Module.${a}\` was supplied but \`${a}\` not included in INCOMING_MODULE_JS_API`)}function oe(a){return a==="FS_createPath"||a==="FS_createDataFile"||a==="FS_createPreloadedFile"||a==="FS_unlink"||a==="addRunDependency"||a==="FS_createLazyFile"||a==="FS_createDevice"||a==="removeRunDependency"}function re(a,l){typeof globalThis<"u"&&!Object.getOwnPropertyDescriptor(globalThis,a)&&Object.defineProperty(globalThis,a,{configurable:!0,get(){l()}})}function Se(a,l){re(a,()=>{Ie(`\`${a}\` is not longer defined by emscripten. ${l}`)})}Se("buffer","Please use HEAP8.buffer or wasmMemory.buffer"),Se("asm","Please use wasmExports instead");function ce(a){re(a,()=>{var l=`\`${a}\` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line`,u=a;u.startsWith("_")||(u="$"+a),l+=` (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='${u}')`,oe(a)&&(l+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),Ie(l)}),de(a)}function de(a){Object.getOwnPropertyDescriptor(t,a)||Object.defineProperty(t,a,{configurable:!0,get(){var l=`'${a}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;oe(a)&&(l+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),at(l)}})}var ve,Ye,rt,ee,xe,ze,et,le,Le,Ft,lt,nt,pe,me=!1;function Me(){var a=rt.buffer;ee=new Int8Array(a),ze=new Int16Array(a),xe=new Uint8Array(a),et=new Uint16Array(a),le=new Int32Array(a),Le=new Uint32Array(a),Ft=new Float32Array(a),lt=new Float64Array(a),nt=new BigInt64Array(a),pe=new BigUint64Array(a)}A(typeof Int32Array<"u"&&typeof Float64Array<"u"&&Int32Array.prototype.subarray!=null&&Int32Array.prototype.set!=null,"JS engine does not provide full typed array support");function Ke(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)_e(t.preRun.shift());ie("preRun"),ye(fe)}function $e(){A(!me),me=!0,H(),!t.noFSInit&&!T.initialized&&T.init(),Er.__wasm_call_ctors(),T.ignorePermissions=!1}function Re(){if(H(),t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)We(t.postRun.shift());ie("postRun"),ye(Be)}var Ee=0,ut=null,xt={},ot=null;function pt(a){Ee++,t.monitorRunDependencies?.(Ee),a?(A(!xt[a]),xt[a]=1,ot===null&&typeof setInterval<"u"&&(ot=setInterval(()=>{if(U){clearInterval(ot),ot=null;return}var l=!1;for(var u in xt)l||(l=!0,F("still waiting on run dependencies:")),F(`dependency: ${u}`);l&&F("(end of list)")},1e4))):F("warning: run dependency added without ID")}function V(a){if(Ee--,t.monitorRunDependencies?.(Ee),a?(A(xt[a]),delete xt[a]):F("warning: run dependency removed without ID"),Ee==0&&(ot!==null&&(clearInterval(ot),ot=null),ut)){var l=ut;ut=null,l()}}function at(a){t.onAbort?.(a),a="Aborted("+a+")",F(a),U=!0;var l=new WebAssembly.RuntimeError(a);throw Ye?.(l),l}function Je(a,l){return(...u)=>{A(me,`native function \`${a}\` called before runtime initialization`);var p=Er[a];return A(p,`exported native function \`${a}\` not found`),A(u.length<=l,`native function \`${a}\` called with ${u.length} args but expects ${l}`),p(...u)}}var yt;function He(){return t.locateFile?_("mujoco.wasm"):""}function jt(a){if(a==yt&&D)return new Uint8Array(D);if(x)return x(a);throw"both async and sync fetching of the wasm failed"}async function ct(a){if(!D)try{var l=await v(a);return new Uint8Array(l)}catch{}return jt(a)}async function _t(a,l){try{var u=await ct(a),p=await WebAssembly.instantiate(u,l);return p}catch(y){F(`failed to asynchronously prepare wasm: ${y}`),M(yt)&&F(`warning: Loading from a file URI (${yt}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`),at(y)}}async function O(a,l,u){if(!a&&typeof WebAssembly.instantiateStreaming=="function"&&!M(l)&&!s)try{var p=fetch(l,{credentials:"same-origin"}),y=await WebAssembly.instantiateStreaming(p,u);return y}catch(E){F(`wasm streaming compile failed: ${E}`),F("falling back to ArrayBuffer instantiation")}return _t(l,u)}function P(){return{env:sh,wasi_snapshot_preview1:sh}}async function se(){function a(R,L){return Er=R.exports,rt=Er.memory,A(rt,"memory not found in wasm exports"),Me(),Sa=Er.__indirect_function_table,A(Sa,"table not found in wasm exports"),gm(Er),V("wasm-instantiate"),Er}pt("wasm-instantiate");var l=t;function u(R){return A(t===l,"the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"),l=null,a(R.instance)}var p=P();if(t.instantiateWasm)return new Promise((R,L)=>{try{t.instantiateWasm(p,(k,$)=>{R(a(k,$))})}catch(k){F(`Module.instantiateWasm callback failed with error: ${k}`),L(k)}});yt??=He();var y=await O(D,yt,p),E=u(y);return E}class Ce{name="ExitStatus";constructor(l){this.message=`Program terminated with exit(${l})`,this.status=l}}var ye=a=>{for(;a.length>0;)a.shift()(t)},Be=[],We=a=>Be.push(a),fe=[],_e=a=>fe.push(a),ke=!0,W=a=>(A(typeof a=="number"),a>>>=0,"0x"+a.toString(16).padStart(8,"0")),X=a=>Qu(a),G=()=>th(),Ie=a=>{Ie.shown||={},Ie.shown[a]||(Ie.shown[a]=1,s&&(a="warning: "+a),F(a))},Ne=typeof TextDecoder<"u"?new TextDecoder:void 0,Fe=(a,l=0,u=NaN)=>{for(var p=l+u,y=l;a[y]&&!(y>=p);)++y;if(y-l>16&&a.buffer&&Ne)return Ne.decode(a.subarray(l,y));for(var E="";l<y;){var R=a[l++];if(!(R&128)){E+=String.fromCharCode(R);continue}var L=a[l++]&63;if((R&224)==192){E+=String.fromCharCode((R&31)<<6|L);continue}var k=a[l++]&63;if((R&240)==224?R=(R&15)<<12|L<<6|k:((R&248)!=240&&Ie("Invalid UTF-8 leading byte "+W(R)+" encountered when deserializing a UTF-8 string in wasm memory to a JS string!"),R=(R&7)<<18|L<<12|k<<6|a[l++]&63),R<65536)E+=String.fromCharCode(R);else{var $=R-65536;E+=String.fromCharCode(55296|$>>10,56320|$&1023)}}return E},tt=(a,l)=>(A(typeof a=="number",`UTF8ToString expects a number (got ${typeof a})`),a?Fe(xe,a,l):""),gt=(a,l,u,p)=>at(`Assertion failed: ${tt(a)}, at: `+[l?tt(l):"unknown filename",u,p?tt(p):"unknown function"]),Te=[],qe=0,St=a=>{var l=new Cn(a);return l.get_caught()||(l.set_caught(!0),qe--),l.set_rethrown(!1),Te.push(l),Ra(a),rh(a)},je=()=>{if(!Te.length)return 0;var a=Te[Te.length-1];return Ra(a.excPtr),a.excPtr},Tt=0,Gt=()=>{Ae(0,0),A(Te.length>0);var a=Te.pop();Zo(a.excPtr),Tt=0};class Cn{constructor(l){this.excPtr=l,this.ptr=l-24}set_type(l){Le[this.ptr+4>>2]=l}get_type(){return Le[this.ptr+4>>2]}set_destructor(l){Le[this.ptr+8>>2]=l}get_destructor(){return Le[this.ptr+8>>2]}set_caught(l){l=l?1:0,ee[this.ptr+12]=l}get_caught(){return ee[this.ptr+12]!=0}set_rethrown(l){l=l?1:0,ee[this.ptr+13]=l}get_rethrown(){return ee[this.ptr+13]!=0}init(l,u){this.set_adjusted_ptr(0),this.set_type(l),this.set_destructor(u)}set_adjusted_ptr(l){Le[this.ptr+16>>2]=l}get_adjusted_ptr(){return Le[this.ptr+16>>2]}}var Di=a=>Zu(a),Yi=a=>{var l=Tt?.excPtr;if(!l)return Di(0),0;var u=new Cn(l);u.set_adjusted_ptr(l);var p=u.get_type();if(!p)return Di(0),l;for(var y of a){if(y===0||y===p)break;var E=u.ptr+16;if(ih(y,p,E))return Di(y),l}return Di(p),l},Es=()=>Yi([]),mr=a=>Yi([a]),_r=()=>{var a=Te.pop();a||at("no exception to throw");var l=a.excPtr;throw a.get_rethrown()||(Te.push(a),a.set_rethrown(!0),a.set_caught(!1),qe++),Tt=new Y(l),Tt},En=a=>{if(a){var l=new Cn(a);Te.push(l),l.set_rethrown(!0),_r()}},Ki=(a,l,u)=>{var p=new Cn(a);throw p.init(l,u),Tt=new Y(a),qe++,Tt},gr=()=>qe,kr=a=>{throw Tt||(Tt=new Y(a)),Tt},Ut={isAbs:a=>a.charAt(0)==="/",splitPath:a=>{var l=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return l.exec(a).slice(1)},normalizeArray:(a,l)=>{for(var u=0,p=a.length-1;p>=0;p--){var y=a[p];y==="."?a.splice(p,1):y===".."?(a.splice(p,1),u++):u&&(a.splice(p,1),u--)}if(l)for(;u;u--)a.unshift("..");return a},normalize:a=>{var l=Ut.isAbs(a),u=a.slice(-1)==="/";return a=Ut.normalizeArray(a.split("/").filter(p=>!!p),!l).join("/"),!a&&!l&&(a="."),a&&u&&(a+="/"),(l?"/":"")+a},dirname:a=>{var l=Ut.splitPath(a),u=l[0],p=l[1];return!u&&!p?".":(p&&(p=p.slice(0,-1)),u+p)},basename:a=>a&&a.match(/([^\/]+|\/)\/*$/)[1],join:(...a)=>Ut.normalize(a.join("/")),join2:(a,l)=>Ut.normalize(a+"/"+l)},Br=()=>{if(s){var a=c("crypto");return l=>a.randomFillSync(l)}return l=>crypto.getRandomValues(l)},vr=a=>{(vr=Br())(a)},Bn={resolve:(...a)=>{for(var l="",u=!1,p=a.length-1;p>=-1&&!u;p--){var y=p>=0?a[p]:T.cwd();if(typeof y!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!y)return"";l=y+"/"+l,u=Ut.isAbs(y)}return l=Ut.normalizeArray(l.split("/").filter(E=>!!E),!u).join("/"),(u?"/":"")+l||"."},relative:(a,l)=>{a=Bn.resolve(a).slice(1),l=Bn.resolve(l).slice(1);function u($){for(var ae=0;ae<$.length&&$[ae]==="";ae++);for(var he=$.length-1;he>=0&&$[he]==="";he--);return ae>he?[]:$.slice(ae,he-ae+1)}for(var p=u(a.split("/")),y=u(l.split("/")),E=Math.min(p.length,y.length),R=E,L=0;L<E;L++)if(p[L]!==y[L]){R=L;break}for(var k=[],L=R;L<p.length;L++)k.push("..");return k=k.concat(y.slice(R)),k.join("/")}},yr=[],ii=a=>{for(var l=0,u=0;u<a.length;++u){var p=a.charCodeAt(u);p<=127?l++:p<=2047?l+=2:p>=55296&&p<=57343?(l+=4,++u):l+=3}return l},br=(a,l,u,p)=>{if(A(typeof a=="string",`stringToUTF8Array expects a string (got ${typeof a})`),!(p>0))return 0;for(var y=u,E=u+p-1,R=0;R<a.length;++R){var L=a.codePointAt(R);if(L<=127){if(u>=E)break;l[u++]=L}else if(L<=2047){if(u+1>=E)break;l[u++]=192|L>>6,l[u++]=128|L&63}else if(L<=65535){if(u+2>=E)break;l[u++]=224|L>>12,l[u++]=128|L>>6&63,l[u++]=128|L&63}else{if(u+3>=E)break;L>1114111&&Ie("Invalid Unicode code point "+W(L)+" encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF)."),l[u++]=240|L>>18,l[u++]=128|L>>12&63,l[u++]=128|L>>6&63,l[u++]=128|L&63,R++}}return l[u]=0,u-y},yn=(a,l,u)=>{var p=ii(a)+1,y=new Array(p),E=br(a,y,0,y.length);return y.length=E,y},j=()=>{if(!yr.length){var a=null;if(s){var l=256,u=Buffer.alloc(l),p=0,y=process.stdin.fd;try{p=b.readSync(y,u,0,l)}catch(E){if(E.toString().includes("EOF"))p=0;else throw E}p>0&&(a=u.slice(0,p).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(a=window.prompt("Input: "),a!==null&&(a+=`
`));if(!a)return null;yr=yn(a)}return yr.shift()},Z={ttys:[],init(){},shutdown(){},register(a,l){Z.ttys[a]={input:[],output:[],ops:l},T.registerDevice(a,Z.stream_ops)},stream_ops:{open(a){var l=Z.ttys[a.node.rdev];if(!l)throw new T.ErrnoError(43);a.tty=l,a.seekable=!1},close(a){a.tty.ops.fsync(a.tty)},fsync(a){a.tty.ops.fsync(a.tty)},read(a,l,u,p,y){if(!a.tty||!a.tty.ops.get_char)throw new T.ErrnoError(60);for(var E=0,R=0;R<p;R++){var L;try{L=a.tty.ops.get_char(a.tty)}catch{throw new T.ErrnoError(29)}if(L===void 0&&E===0)throw new T.ErrnoError(6);if(L==null)break;E++,l[u+R]=L}return E&&(a.node.atime=Date.now()),E},write(a,l,u,p,y){if(!a.tty||!a.tty.ops.put_char)throw new T.ErrnoError(60);try{for(var E=0;E<p;E++)a.tty.ops.put_char(a.tty,l[u+E])}catch{throw new T.ErrnoError(29)}return p&&(a.node.mtime=a.node.ctime=Date.now()),E}},default_tty_ops:{get_char(a){return j()},put_char(a,l){l===null||l===10?(I(Fe(a.output)),a.output=[]):l!=0&&a.output.push(l)},fsync(a){a.output?.length>0&&(I(Fe(a.output)),a.output=[])},ioctl_tcgets(a){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(a,l,u){return 0},ioctl_tiocgwinsz(a){return[24,80]}},default_tty1_ops:{put_char(a,l){l===null||l===10?(F(Fe(a.output)),a.output=[]):l!=0&&a.output.push(l)},fsync(a){a.output?.length>0&&(F(Fe(a.output)),a.output=[])}}},ue=a=>{at("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported")},S={ops_table:null,mount(a){return S.createNode(null,"/",16895,0)},createNode(a,l,u,p){if(T.isBlkdev(u)||T.isFIFO(u))throw new T.ErrnoError(63);S.ops_table||={dir:{node:{getattr:S.node_ops.getattr,setattr:S.node_ops.setattr,lookup:S.node_ops.lookup,mknod:S.node_ops.mknod,rename:S.node_ops.rename,unlink:S.node_ops.unlink,rmdir:S.node_ops.rmdir,readdir:S.node_ops.readdir,symlink:S.node_ops.symlink},stream:{llseek:S.stream_ops.llseek}},file:{node:{getattr:S.node_ops.getattr,setattr:S.node_ops.setattr},stream:{llseek:S.stream_ops.llseek,read:S.stream_ops.read,write:S.stream_ops.write,mmap:S.stream_ops.mmap,msync:S.stream_ops.msync}},link:{node:{getattr:S.node_ops.getattr,setattr:S.node_ops.setattr,readlink:S.node_ops.readlink},stream:{}},chrdev:{node:{getattr:S.node_ops.getattr,setattr:S.node_ops.setattr},stream:T.chrdev_stream_ops}};var y=T.createNode(a,l,u,p);return T.isDir(y.mode)?(y.node_ops=S.ops_table.dir.node,y.stream_ops=S.ops_table.dir.stream,y.contents={}):T.isFile(y.mode)?(y.node_ops=S.ops_table.file.node,y.stream_ops=S.ops_table.file.stream,y.usedBytes=0,y.contents=null):T.isLink(y.mode)?(y.node_ops=S.ops_table.link.node,y.stream_ops=S.ops_table.link.stream):T.isChrdev(y.mode)&&(y.node_ops=S.ops_table.chrdev.node,y.stream_ops=S.ops_table.chrdev.stream),y.atime=y.mtime=y.ctime=Date.now(),a&&(a.contents[l]=y,a.atime=a.mtime=a.ctime=y.atime),y},getFileDataAsTypedArray(a){return a.contents?a.contents.subarray?a.contents.subarray(0,a.usedBytes):new Uint8Array(a.contents):new Uint8Array(0)},expandFileStorage(a,l){var u=a.contents?a.contents.length:0;if(!(u>=l)){var p=1024*1024;l=Math.max(l,u*(u<p?2:1.125)>>>0),u!=0&&(l=Math.max(l,256));var y=a.contents;a.contents=new Uint8Array(l),a.usedBytes>0&&a.contents.set(y.subarray(0,a.usedBytes),0)}},resizeFileStorage(a,l){if(a.usedBytes!=l)if(l==0)a.contents=null,a.usedBytes=0;else{var u=a.contents;a.contents=new Uint8Array(l),u&&a.contents.set(u.subarray(0,Math.min(l,a.usedBytes))),a.usedBytes=l}},node_ops:{getattr(a){var l={};return l.dev=T.isChrdev(a.mode)?a.id:1,l.ino=a.id,l.mode=a.mode,l.nlink=1,l.uid=0,l.gid=0,l.rdev=a.rdev,T.isDir(a.mode)?l.size=4096:T.isFile(a.mode)?l.size=a.usedBytes:T.isLink(a.mode)?l.size=a.link.length:l.size=0,l.atime=new Date(a.atime),l.mtime=new Date(a.mtime),l.ctime=new Date(a.ctime),l.blksize=4096,l.blocks=Math.ceil(l.size/l.blksize),l},setattr(a,l){for(const u of["mode","atime","mtime","ctime"])l[u]!=null&&(a[u]=l[u]);l.size!==void 0&&S.resizeFileStorage(a,l.size)},lookup(a,l){throw new T.ErrnoError(44)},mknod(a,l,u,p){return S.createNode(a,l,u,p)},rename(a,l,u){var p;try{p=T.lookupNode(l,u)}catch{}if(p){if(T.isDir(a.mode))for(var y in p.contents)throw new T.ErrnoError(55);T.hashRemoveNode(p)}delete a.parent.contents[a.name],l.contents[u]=a,a.name=u,l.ctime=l.mtime=a.parent.ctime=a.parent.mtime=Date.now()},unlink(a,l){delete a.contents[l],a.ctime=a.mtime=Date.now()},rmdir(a,l){var u=T.lookupNode(a,l);for(var p in u.contents)throw new T.ErrnoError(55);delete a.contents[l],a.ctime=a.mtime=Date.now()},readdir(a){return[".","..",...Object.keys(a.contents)]},symlink(a,l,u){var p=S.createNode(a,l,41471,0);return p.link=u,p},readlink(a){if(!T.isLink(a.mode))throw new T.ErrnoError(28);return a.link}},stream_ops:{read(a,l,u,p,y){var E=a.node.contents;if(y>=a.node.usedBytes)return 0;var R=Math.min(a.node.usedBytes-y,p);if(A(R>=0),R>8&&E.subarray)l.set(E.subarray(y,y+R),u);else for(var L=0;L<R;L++)l[u+L]=E[y+L];return R},write(a,l,u,p,y,E){if(A(!(l instanceof ArrayBuffer)),l.buffer===ee.buffer&&(E=!1),!p)return 0;var R=a.node;if(R.mtime=R.ctime=Date.now(),l.subarray&&(!R.contents||R.contents.subarray)){if(E)return A(y===0,"canOwn must imply no weird position inside the file"),R.contents=l.subarray(u,u+p),R.usedBytes=p,p;if(R.usedBytes===0&&y===0)return R.contents=l.slice(u,u+p),R.usedBytes=p,p;if(y+p<=R.usedBytes)return R.contents.set(l.subarray(u,u+p),y),p}if(S.expandFileStorage(R,y+p),R.contents.subarray&&l.subarray)R.contents.set(l.subarray(u,u+p),y);else for(var L=0;L<p;L++)R.contents[y+L]=l[u+L];return R.usedBytes=Math.max(R.usedBytes,y+p),p},llseek(a,l,u){var p=l;if(u===1?p+=a.position:u===2&&T.isFile(a.node.mode)&&(p+=a.node.usedBytes),p<0)throw new T.ErrnoError(28);return p},mmap(a,l,u,p,y){if(!T.isFile(a.node.mode))throw new T.ErrnoError(43);var E,R,L=a.node.contents;if(!(y&2)&&L&&L.buffer===ee.buffer)R=!1,E=L.byteOffset;else{if(R=!0,E=ue(),!E)throw new T.ErrnoError(48);L&&((u>0||u+l<L.length)&&(L.subarray?L=L.subarray(u,u+l):L=Array.prototype.slice.call(L,u,u+l)),ee.set(L,E))}return{ptr:E,allocated:R}},msync(a,l,u,p,y){return S.stream_ops.write(a,l,0,p,u,!1),0}}},z=async a=>{var l=await v(a);return A(l,`Loading data file "${a}" failed (no arrayBuffer).`),new Uint8Array(l)},J=(...a)=>T.createDataFile(...a),Q=a=>{for(var l=a;;){if(!xt[a])return a;a=l+Math.random()}},te=[],Ve=(a,l,u,p)=>{typeof Browser<"u"&&Browser.init();var y=!1;return te.forEach(E=>{y||E.canHandle(l)&&(E.handle(a,l,u,p),y=!0)}),y},Qe=(a,l,u,p,y,E,R,L,k,$)=>{var ae=l?Bn.resolve(Ut.join2(a,l)):a,he=Q(`cp ${ae}`);function be(ge){function we(dt){$?.(),L||J(a,l,dt,p,y,k),E?.(),V(he)}Ve(ge,ae,we,()=>{R?.(),V(he)})||we(ge)}pt(he),typeof u=="string"?z(u).then(be,R):be(u)},Ue=a=>{var l={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},u=l[a];if(typeof u>"u")throw new Error(`Unknown file open mode: ${a}`);return u},Xe=(a,l)=>{var u=0;return a&&(u|=365),l&&(u|=146),u},it=a=>tt($u(a)),mt={EPERM:63,ENOENT:44,ESRCH:71,EINTR:27,EIO:29,ENXIO:60,E2BIG:1,ENOEXEC:45,EBADF:8,ECHILD:12,EAGAIN:6,EWOULDBLOCK:6,ENOMEM:48,EACCES:2,EFAULT:21,ENOTBLK:105,EBUSY:10,EEXIST:20,EXDEV:75,ENODEV:43,ENOTDIR:54,EISDIR:31,EINVAL:28,ENFILE:41,EMFILE:33,ENOTTY:59,ETXTBSY:74,EFBIG:22,ENOSPC:51,ESPIPE:70,EROFS:69,EMLINK:34,EPIPE:64,EDOM:18,ERANGE:68,ENOMSG:49,EIDRM:24,ECHRNG:106,EL2NSYNC:156,EL3HLT:107,EL3RST:108,ELNRNG:109,EUNATCH:110,ENOCSI:111,EL2HLT:112,EDEADLK:16,ENOLCK:46,EBADE:113,EBADR:114,EXFULL:115,ENOANO:104,EBADRQC:103,EBADSLT:102,EDEADLOCK:16,EBFONT:101,ENOSTR:100,ENODATA:116,ETIME:117,ENOSR:118,ENONET:119,ENOPKG:120,EREMOTE:121,ENOLINK:47,EADV:122,ESRMNT:123,ECOMM:124,EPROTO:65,EMULTIHOP:36,EDOTDOT:125,EBADMSG:9,ENOTUNIQ:126,EBADFD:127,EREMCHG:128,ELIBACC:129,ELIBBAD:130,ELIBSCN:131,ELIBMAX:132,ELIBEXEC:133,ENOSYS:52,ENOTEMPTY:55,ENAMETOOLONG:37,ELOOP:32,EOPNOTSUPP:138,EPFNOSUPPORT:139,ECONNRESET:15,ENOBUFS:42,EAFNOSUPPORT:5,EPROTOTYPE:67,ENOTSOCK:57,ENOPROTOOPT:50,ESHUTDOWN:140,ECONNREFUSED:14,EADDRINUSE:3,ECONNABORTED:13,ENETUNREACH:40,ENETDOWN:38,ETIMEDOUT:73,EHOSTDOWN:142,EHOSTUNREACH:23,EINPROGRESS:26,EALREADY:7,EDESTADDRREQ:17,EMSGSIZE:35,EPROTONOSUPPORT:66,ESOCKTNOSUPPORT:137,EADDRNOTAVAIL:4,ENETRESET:39,EISCONN:30,ENOTCONN:53,ETOOMANYREFS:141,EUSERS:136,EDQUOT:19,ESTALE:72,ENOTSUP:138,ENOMEDIUM:148,EILSEQ:25,EOVERFLOW:61,ECANCELED:11,ENOTRECOVERABLE:56,EOWNERDEAD:62,ESTRPIPE:135},T={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,readFiles:{},ErrnoError:class extends Error{name="ErrnoError";constructor(a){super(me?it(a):""),this.errno=a;for(var l in mt)if(mt[l]===a){this.code=l;break}}},FSStream:class{shared={};get object(){return this.node}set object(a){this.node=a}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(a){this.shared.flags=a}get position(){return this.shared.position}set position(a){this.shared.position=a}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(a,l,u,p){a||(a=this),this.parent=a,this.mount=a.mount,this.id=T.nextInode++,this.name=l,this.mode=u,this.rdev=p,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(a){a?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(a){a?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return T.isDir(this.mode)}get isDevice(){return T.isChrdev(this.mode)}},lookupPath(a,l={}){if(!a)throw new T.ErrnoError(44);l.follow_mount??=!0,Ut.isAbs(a)||(a=T.cwd()+"/"+a);e:for(var u=0;u<40;u++){for(var p=a.split("/").filter($=>!!$),y=T.root,E="/",R=0;R<p.length;R++){var L=R===p.length-1;if(L&&l.parent)break;if(p[R]!=="."){if(p[R]===".."){if(E=Ut.dirname(E),T.isRoot(y)){a=E+"/"+p.slice(R+1).join("/");continue e}else y=y.parent;continue}E=Ut.join2(E,p[R]);try{y=T.lookupNode(y,p[R])}catch($){if($?.errno===44&&L&&l.noent_okay)return{path:E};throw $}if(T.isMountpoint(y)&&(!L||l.follow_mount)&&(y=y.mounted.root),T.isLink(y.mode)&&(!L||l.follow)){if(!y.node_ops.readlink)throw new T.ErrnoError(52);var k=y.node_ops.readlink(y);Ut.isAbs(k)||(k=Ut.dirname(E)+"/"+k),a=k+"/"+p.slice(R+1).join("/");continue e}}}return{path:E,node:y}}throw new T.ErrnoError(32)},getPath(a){for(var l;;){if(T.isRoot(a)){var u=a.mount.mountpoint;return l?u[u.length-1]!=="/"?`${u}/${l}`:u+l:u}l=l?`${a.name}/${l}`:a.name,a=a.parent}},hashName(a,l){for(var u=0,p=0;p<l.length;p++)u=(u<<5)-u+l.charCodeAt(p)|0;return(a+u>>>0)%T.nameTable.length},hashAddNode(a){var l=T.hashName(a.parent.id,a.name);a.name_next=T.nameTable[l],T.nameTable[l]=a},hashRemoveNode(a){var l=T.hashName(a.parent.id,a.name);if(T.nameTable[l]===a)T.nameTable[l]=a.name_next;else for(var u=T.nameTable[l];u;){if(u.name_next===a){u.name_next=a.name_next;break}u=u.name_next}},lookupNode(a,l){var u=T.mayLookup(a);if(u)throw new T.ErrnoError(u);for(var p=T.hashName(a.id,l),y=T.nameTable[p];y;y=y.name_next){var E=y.name;if(y.parent.id===a.id&&E===l)return y}return T.lookup(a,l)},createNode(a,l,u,p){A(typeof a=="object");var y=new T.FSNode(a,l,u,p);return T.hashAddNode(y),y},destroyNode(a){T.hashRemoveNode(a)},isRoot(a){return a===a.parent},isMountpoint(a){return!!a.mounted},isFile(a){return(a&61440)===32768},isDir(a){return(a&61440)===16384},isLink(a){return(a&61440)===40960},isChrdev(a){return(a&61440)===8192},isBlkdev(a){return(a&61440)===24576},isFIFO(a){return(a&61440)===4096},isSocket(a){return(a&49152)===49152},flagsToPermissionString(a){var l=["r","w","rw"][a&3];return a&512&&(l+="w"),l},nodePermissions(a,l){return T.ignorePermissions?0:l.includes("r")&&!(a.mode&292)||l.includes("w")&&!(a.mode&146)||l.includes("x")&&!(a.mode&73)?2:0},mayLookup(a){if(!T.isDir(a.mode))return 54;var l=T.nodePermissions(a,"x");return l||(a.node_ops.lookup?0:2)},mayCreate(a,l){if(!T.isDir(a.mode))return 54;try{var u=T.lookupNode(a,l);return 20}catch{}return T.nodePermissions(a,"wx")},mayDelete(a,l,u){var p;try{p=T.lookupNode(a,l)}catch(E){return E.errno}var y=T.nodePermissions(a,"wx");if(y)return y;if(u){if(!T.isDir(p.mode))return 54;if(T.isRoot(p)||T.getPath(p)===T.cwd())return 10}else if(T.isDir(p.mode))return 31;return 0},mayOpen(a,l){return a?T.isLink(a.mode)?32:T.isDir(a.mode)&&(T.flagsToPermissionString(l)!=="r"||l&576)?31:T.nodePermissions(a,T.flagsToPermissionString(l)):44},checkOpExists(a,l){if(!a)throw new T.ErrnoError(l);return a},MAX_OPEN_FDS:4096,nextfd(){for(var a=0;a<=T.MAX_OPEN_FDS;a++)if(!T.streams[a])return a;throw new T.ErrnoError(33)},getStreamChecked(a){var l=T.getStream(a);if(!l)throw new T.ErrnoError(8);return l},getStream:a=>T.streams[a],createStream(a,l=-1){return A(l>=-1),a=Object.assign(new T.FSStream,a),l==-1&&(l=T.nextfd()),a.fd=l,T.streams[l]=a,a},closeStream(a){T.streams[a]=null},dupStream(a,l=-1){var u=T.createStream(a,l);return u.stream_ops?.dup?.(u),u},doSetAttr(a,l,u){var p=a?.stream_ops.setattr,y=p?a:l;p??=l.node_ops.setattr,T.checkOpExists(p,63),p(y,u)},chrdev_stream_ops:{open(a){var l=T.getDevice(a.node.rdev);a.stream_ops=l.stream_ops,a.stream_ops.open?.(a)},llseek(){throw new T.ErrnoError(70)}},major:a=>a>>8,minor:a=>a&255,makedev:(a,l)=>a<<8|l,registerDevice(a,l){T.devices[a]={stream_ops:l}},getDevice:a=>T.devices[a],getMounts(a){for(var l=[],u=[a];u.length;){var p=u.pop();l.push(p),u.push(...p.mounts)}return l},syncfs(a,l){typeof a=="function"&&(l=a,a=!1),T.syncFSRequests++,T.syncFSRequests>1&&F(`warning: ${T.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var u=T.getMounts(T.root.mount),p=0;function y(R){return A(T.syncFSRequests>0),T.syncFSRequests--,l(R)}function E(R){if(R)return E.errored?void 0:(E.errored=!0,y(R));++p>=u.length&&y(null)}u.forEach(R=>{if(!R.type.syncfs)return E(null);R.type.syncfs(R,a,E)})},mount(a,l,u){if(typeof a=="string")throw a;var p=u==="/",y=!u,E;if(p&&T.root)throw new T.ErrnoError(10);if(!p&&!y){var R=T.lookupPath(u,{follow_mount:!1});if(u=R.path,E=R.node,T.isMountpoint(E))throw new T.ErrnoError(10);if(!T.isDir(E.mode))throw new T.ErrnoError(54)}var L={type:a,opts:l,mountpoint:u,mounts:[]},k=a.mount(L);return k.mount=L,L.root=k,p?T.root=k:E&&(E.mounted=L,E.mount&&E.mount.mounts.push(L)),k},unmount(a){var l=T.lookupPath(a,{follow_mount:!1});if(!T.isMountpoint(l.node))throw new T.ErrnoError(28);var u=l.node,p=u.mounted,y=T.getMounts(p);Object.keys(T.nameTable).forEach(R=>{for(var L=T.nameTable[R];L;){var k=L.name_next;y.includes(L.mount)&&T.destroyNode(L),L=k}}),u.mounted=null;var E=u.mount.mounts.indexOf(p);A(E!==-1),u.mount.mounts.splice(E,1)},lookup(a,l){return a.node_ops.lookup(a,l)},mknod(a,l,u){var p=T.lookupPath(a,{parent:!0}),y=p.node,E=Ut.basename(a);if(!E)throw new T.ErrnoError(28);if(E==="."||E==="..")throw new T.ErrnoError(20);var R=T.mayCreate(y,E);if(R)throw new T.ErrnoError(R);if(!y.node_ops.mknod)throw new T.ErrnoError(63);return y.node_ops.mknod(y,E,l,u)},statfs(a){return T.statfsNode(T.lookupPath(a,{follow:!0}).node)},statfsStream(a){return T.statfsNode(a.node)},statfsNode(a){var l={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:T.nextInode,ffree:T.nextInode-1,fsid:42,flags:2,namelen:255};return a.node_ops.statfs&&Object.assign(l,a.node_ops.statfs(a.mount.opts.root)),l},create(a,l=438){return l&=4095,l|=32768,T.mknod(a,l,0)},mkdir(a,l=511){return l&=1023,l|=16384,T.mknod(a,l,0)},mkdirTree(a,l){var u=a.split("/"),p="";for(var y of u)if(y){(p||Ut.isAbs(a))&&(p+="/"),p+=y;try{T.mkdir(p,l)}catch(E){if(E.errno!=20)throw E}}},mkdev(a,l,u){return typeof u>"u"&&(u=l,l=438),l|=8192,T.mknod(a,l,u)},symlink(a,l){if(!Bn.resolve(a))throw new T.ErrnoError(44);var u=T.lookupPath(l,{parent:!0}),p=u.node;if(!p)throw new T.ErrnoError(44);var y=Ut.basename(l),E=T.mayCreate(p,y);if(E)throw new T.ErrnoError(E);if(!p.node_ops.symlink)throw new T.ErrnoError(63);return p.node_ops.symlink(p,y,a)},rename(a,l){var u=Ut.dirname(a),p=Ut.dirname(l),y=Ut.basename(a),E=Ut.basename(l),R,L,k;if(R=T.lookupPath(a,{parent:!0}),L=R.node,R=T.lookupPath(l,{parent:!0}),k=R.node,!L||!k)throw new T.ErrnoError(44);if(L.mount!==k.mount)throw new T.ErrnoError(75);var $=T.lookupNode(L,y),ae=Bn.relative(a,p);if(ae.charAt(0)!==".")throw new T.ErrnoError(28);if(ae=Bn.relative(l,u),ae.charAt(0)!==".")throw new T.ErrnoError(55);var he;try{he=T.lookupNode(k,E)}catch{}if($!==he){var be=T.isDir($.mode),ge=T.mayDelete(L,y,be);if(ge)throw new T.ErrnoError(ge);if(ge=he?T.mayDelete(k,E,be):T.mayCreate(k,E),ge)throw new T.ErrnoError(ge);if(!L.node_ops.rename)throw new T.ErrnoError(63);if(T.isMountpoint($)||he&&T.isMountpoint(he))throw new T.ErrnoError(10);if(k!==L&&(ge=T.nodePermissions(L,"w"),ge))throw new T.ErrnoError(ge);T.hashRemoveNode($);try{L.node_ops.rename($,k,E),$.parent=k}catch(we){throw we}finally{T.hashAddNode($)}}},rmdir(a){var l=T.lookupPath(a,{parent:!0}),u=l.node,p=Ut.basename(a),y=T.lookupNode(u,p),E=T.mayDelete(u,p,!0);if(E)throw new T.ErrnoError(E);if(!u.node_ops.rmdir)throw new T.ErrnoError(63);if(T.isMountpoint(y))throw new T.ErrnoError(10);u.node_ops.rmdir(u,p),T.destroyNode(y)},readdir(a){var l=T.lookupPath(a,{follow:!0}),u=l.node,p=T.checkOpExists(u.node_ops.readdir,54);return p(u)},unlink(a){var l=T.lookupPath(a,{parent:!0}),u=l.node;if(!u)throw new T.ErrnoError(44);var p=Ut.basename(a),y=T.lookupNode(u,p),E=T.mayDelete(u,p,!1);if(E)throw new T.ErrnoError(E);if(!u.node_ops.unlink)throw new T.ErrnoError(63);if(T.isMountpoint(y))throw new T.ErrnoError(10);u.node_ops.unlink(u,p),T.destroyNode(y)},readlink(a){var l=T.lookupPath(a),u=l.node;if(!u)throw new T.ErrnoError(44);if(!u.node_ops.readlink)throw new T.ErrnoError(28);return u.node_ops.readlink(u)},stat(a,l){var u=T.lookupPath(a,{follow:!l}),p=u.node,y=T.checkOpExists(p.node_ops.getattr,63);return y(p)},fstat(a){var l=T.getStreamChecked(a),u=l.node,p=l.stream_ops.getattr,y=p?l:u;return p??=u.node_ops.getattr,T.checkOpExists(p,63),p(y)},lstat(a){return T.stat(a,!0)},doChmod(a,l,u,p){T.doSetAttr(a,l,{mode:u&4095|l.mode&-4096,ctime:Date.now(),dontFollow:p})},chmod(a,l,u){var p;if(typeof a=="string"){var y=T.lookupPath(a,{follow:!u});p=y.node}else p=a;T.doChmod(null,p,l,u)},lchmod(a,l){T.chmod(a,l,!0)},fchmod(a,l){var u=T.getStreamChecked(a);T.doChmod(u,u.node,l,!1)},doChown(a,l,u){T.doSetAttr(a,l,{timestamp:Date.now(),dontFollow:u})},chown(a,l,u,p){var y;if(typeof a=="string"){var E=T.lookupPath(a,{follow:!p});y=E.node}else y=a;T.doChown(null,y,p)},lchown(a,l,u){T.chown(a,l,u,!0)},fchown(a,l,u){var p=T.getStreamChecked(a);T.doChown(p,p.node,!1)},doTruncate(a,l,u){if(T.isDir(l.mode))throw new T.ErrnoError(31);if(!T.isFile(l.mode))throw new T.ErrnoError(28);var p=T.nodePermissions(l,"w");if(p)throw new T.ErrnoError(p);T.doSetAttr(a,l,{size:u,timestamp:Date.now()})},truncate(a,l){if(l<0)throw new T.ErrnoError(28);var u;if(typeof a=="string"){var p=T.lookupPath(a,{follow:!0});u=p.node}else u=a;T.doTruncate(null,u,l)},ftruncate(a,l){var u=T.getStreamChecked(a);if(l<0||(u.flags&2097155)===0)throw new T.ErrnoError(28);T.doTruncate(u,u.node,l)},utime(a,l,u){var p=T.lookupPath(a,{follow:!0}),y=p.node,E=T.checkOpExists(y.node_ops.setattr,63);E(y,{atime:l,mtime:u})},open(a,l,u=438){if(a==="")throw new T.ErrnoError(44);l=typeof l=="string"?Ue(l):l,l&64?u=u&4095|32768:u=0;var p,y;if(typeof a=="object")p=a;else{y=a.endsWith("/");var E=T.lookupPath(a,{follow:!(l&131072),noent_okay:!0});p=E.node,a=E.path}var R=!1;if(l&64)if(p){if(l&128)throw new T.ErrnoError(20)}else{if(y)throw new T.ErrnoError(31);p=T.mknod(a,u|511,0),R=!0}if(!p)throw new T.ErrnoError(44);if(T.isChrdev(p.mode)&&(l&=-513),l&65536&&!T.isDir(p.mode))throw new T.ErrnoError(54);if(!R){var L=T.mayOpen(p,l);if(L)throw new T.ErrnoError(L)}l&512&&!R&&T.truncate(p,0),l&=-131713;var k=T.createStream({node:p,path:T.getPath(p),flags:l,seekable:!0,position:0,stream_ops:p.stream_ops,ungotten:[],error:!1});return k.stream_ops.open&&k.stream_ops.open(k),R&&T.chmod(p,u&511),t.logReadFiles&&!(l&1)&&(a in T.readFiles||(T.readFiles[a]=1)),k},close(a){if(T.isClosed(a))throw new T.ErrnoError(8);a.getdents&&(a.getdents=null);try{a.stream_ops.close&&a.stream_ops.close(a)}catch(l){throw l}finally{T.closeStream(a.fd)}a.fd=null},isClosed(a){return a.fd===null},llseek(a,l,u){if(T.isClosed(a))throw new T.ErrnoError(8);if(!a.seekable||!a.stream_ops.llseek)throw new T.ErrnoError(70);if(u!=0&&u!=1&&u!=2)throw new T.ErrnoError(28);return a.position=a.stream_ops.llseek(a,l,u),a.ungotten=[],a.position},read(a,l,u,p,y){if(A(u>=0),p<0||y<0)throw new T.ErrnoError(28);if(T.isClosed(a))throw new T.ErrnoError(8);if((a.flags&2097155)===1)throw new T.ErrnoError(8);if(T.isDir(a.node.mode))throw new T.ErrnoError(31);if(!a.stream_ops.read)throw new T.ErrnoError(28);var E=typeof y<"u";if(!E)y=a.position;else if(!a.seekable)throw new T.ErrnoError(70);var R=a.stream_ops.read(a,l,u,p,y);return E||(a.position+=R),R},write(a,l,u,p,y,E){if(A(u>=0),p<0||y<0)throw new T.ErrnoError(28);if(T.isClosed(a))throw new T.ErrnoError(8);if((a.flags&2097155)===0)throw new T.ErrnoError(8);if(T.isDir(a.node.mode))throw new T.ErrnoError(31);if(!a.stream_ops.write)throw new T.ErrnoError(28);a.seekable&&a.flags&1024&&T.llseek(a,0,2);var R=typeof y<"u";if(!R)y=a.position;else if(!a.seekable)throw new T.ErrnoError(70);var L=a.stream_ops.write(a,l,u,p,y,E);return R||(a.position+=L),L},mmap(a,l,u,p,y){if((p&2)!==0&&(y&2)===0&&(a.flags&2097155)!==2)throw new T.ErrnoError(2);if((a.flags&2097155)===1)throw new T.ErrnoError(2);if(!a.stream_ops.mmap)throw new T.ErrnoError(43);if(!l)throw new T.ErrnoError(28);return a.stream_ops.mmap(a,l,u,p,y)},msync(a,l,u,p,y){return A(u>=0),a.stream_ops.msync?a.stream_ops.msync(a,l,u,p,y):0},ioctl(a,l,u){if(!a.stream_ops.ioctl)throw new T.ErrnoError(59);return a.stream_ops.ioctl(a,l,u)},readFile(a,l={}){if(l.flags=l.flags||0,l.encoding=l.encoding||"binary",l.encoding!=="utf8"&&l.encoding!=="binary")throw new Error(`Invalid encoding type "${l.encoding}"`);var u=T.open(a,l.flags),p=T.stat(a),y=p.size,E=new Uint8Array(y);return T.read(u,E,0,y,0),l.encoding==="utf8"&&(E=Fe(E)),T.close(u),E},writeFile(a,l,u={}){u.flags=u.flags||577;var p=T.open(a,u.flags,u.mode);if(typeof l=="string"&&(l=new Uint8Array(yn(l))),ArrayBuffer.isView(l))T.write(p,l,0,l.byteLength,void 0,u.canOwn);else throw new Error("Unsupported data type");T.close(p)},cwd:()=>T.currentPath,chdir(a){var l=T.lookupPath(a,{follow:!0});if(l.node===null)throw new T.ErrnoError(44);if(!T.isDir(l.node.mode))throw new T.ErrnoError(54);var u=T.nodePermissions(l.node,"x");if(u)throw new T.ErrnoError(u);T.currentPath=l.path},createDefaultDirectories(){T.mkdir("/tmp"),T.mkdir("/home"),T.mkdir("/home/web_user")},createDefaultDevices(){T.mkdir("/dev"),T.registerDevice(T.makedev(1,3),{read:()=>0,write:(p,y,E,R,L)=>R,llseek:()=>0}),T.mkdev("/dev/null",T.makedev(1,3)),Z.register(T.makedev(5,0),Z.default_tty_ops),Z.register(T.makedev(6,0),Z.default_tty1_ops),T.mkdev("/dev/tty",T.makedev(5,0)),T.mkdev("/dev/tty1",T.makedev(6,0));var a=new Uint8Array(1024),l=0,u=()=>(l===0&&(vr(a),l=a.byteLength),a[--l]);T.createDevice("/dev","random",u),T.createDevice("/dev","urandom",u),T.mkdir("/dev/shm"),T.mkdir("/dev/shm/tmp")},createSpecialDirectories(){T.mkdir("/proc");var a=T.mkdir("/proc/self");T.mkdir("/proc/self/fd"),T.mount({mount(){var l=T.createNode(a,"fd",16895,73);return l.stream_ops={llseek:S.stream_ops.llseek},l.node_ops={lookup(u,p){var y=+p,E=T.getStreamChecked(y),R={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>E.path},id:y+1};return R.parent=R,R},readdir(){return Array.from(T.streams.entries()).filter(([u,p])=>p).map(([u,p])=>u.toString())}},l}},{},"/proc/self/fd")},createStandardStreams(a,l,u){a?T.createDevice("/dev","stdin",a):T.symlink("/dev/tty","/dev/stdin"),l?T.createDevice("/dev","stdout",null,l):T.symlink("/dev/tty","/dev/stdout"),u?T.createDevice("/dev","stderr",null,u):T.symlink("/dev/tty1","/dev/stderr");var p=T.open("/dev/stdin",0),y=T.open("/dev/stdout",1),E=T.open("/dev/stderr",1);A(p.fd===0,`invalid handle for stdin (${p.fd})`),A(y.fd===1,`invalid handle for stdout (${y.fd})`),A(E.fd===2,`invalid handle for stderr (${E.fd})`)},staticInit(){T.nameTable=new Array(4096),T.mount(S,{},"/"),T.createDefaultDirectories(),T.createDefaultDevices(),T.createSpecialDirectories(),T.filesystems={MEMFS:S}},init(a,l,u){A(!T.initialized,"FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"),T.initialized=!0,a??=t.stdin,l??=t.stdout,u??=t.stderr,T.createStandardStreams(a,l,u)},quit(){T.initialized=!1,Ko(0);for(var a of T.streams)a&&T.close(a)},findObject(a,l){var u=T.analyzePath(a,l);return u.exists?u.object:null},analyzePath(a,l){try{var u=T.lookupPath(a,{follow:!l});a=u.path}catch{}var p={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var u=T.lookupPath(a,{parent:!0});p.parentExists=!0,p.parentPath=u.path,p.parentObject=u.node,p.name=Ut.basename(a),u=T.lookupPath(a,{follow:!l}),p.exists=!0,p.path=u.path,p.object=u.node,p.name=u.node.name,p.isRoot=u.path==="/"}catch(y){p.error=y.errno}return p},createPath(a,l,u,p){a=typeof a=="string"?a:T.getPath(a);for(var y=l.split("/").reverse();y.length;){var E=y.pop();if(E){var R=Ut.join2(a,E);try{T.mkdir(R)}catch(L){if(L.errno!=20)throw L}a=R}}return R},createFile(a,l,u,p,y){var E=Ut.join2(typeof a=="string"?a:T.getPath(a),l),R=Xe(p,y);return T.create(E,R)},createDataFile(a,l,u,p,y,E){var R=l;a&&(a=typeof a=="string"?a:T.getPath(a),R=l?Ut.join2(a,l):a);var L=Xe(p,y),k=T.create(R,L);if(u){if(typeof u=="string"){for(var $=new Array(u.length),ae=0,he=u.length;ae<he;++ae)$[ae]=u.charCodeAt(ae);u=$}T.chmod(k,L|146);var be=T.open(k,577);T.write(be,u,0,u.length,0,E),T.close(be),T.chmod(k,L)}},createDevice(a,l,u,p){var y=Ut.join2(typeof a=="string"?a:T.getPath(a),l),E=Xe(!!u,!!p);T.createDevice.major??=64;var R=T.makedev(T.createDevice.major++,0);return T.registerDevice(R,{open(L){L.seekable=!1},close(L){p?.buffer?.length&&p(10)},read(L,k,$,ae,he){for(var be=0,ge=0;ge<ae;ge++){var we;try{we=u()}catch{throw new T.ErrnoError(29)}if(we===void 0&&be===0)throw new T.ErrnoError(6);if(we==null)break;be++,k[$+ge]=we}return be&&(L.node.atime=Date.now()),be},write(L,k,$,ae,he){for(var be=0;be<ae;be++)try{p(k[$+be])}catch{throw new T.ErrnoError(29)}return ae&&(L.node.mtime=L.node.ctime=Date.now()),be}}),T.mkdev(y,E,R)},forceLoadFile(a){if(a.isDevice||a.isFolder||a.link||a.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{a.contents=x(a.url),a.usedBytes=a.contents.length}catch{throw new T.ErrnoError(29)}},createLazyFile(a,l,u,p,y){class E{lengthKnown=!1;chunks=[];get(ge){if(!(ge>this.length-1||ge<0)){var we=ge%this.chunkSize,dt=ge/this.chunkSize|0;return this.getter(dt)[we]}}setDataGetter(ge){this.getter=ge}cacheLength(){var ge=new XMLHttpRequest;if(ge.open("HEAD",u,!1),ge.send(null),!(ge.status>=200&&ge.status<300||ge.status===304))throw new Error("Couldn't load "+u+". Status: "+ge.status);var we=Number(ge.getResponseHeader("Content-length")),dt,Pt=(dt=ge.getResponseHeader("Accept-Ranges"))&&dt==="bytes",Rt=(dt=ge.getResponseHeader("Content-Encoding"))&&dt==="gzip",$t=1024*1024;Pt||($t=we);var Bt=(cn,Pn)=>{if(cn>Pn)throw new Error("invalid range ("+cn+", "+Pn+") or no bytes requested!");if(Pn>we-1)throw new Error("only "+we+" bytes available! programmer error!");var Yt=new XMLHttpRequest;if(Yt.open("GET",u,!1),we!==$t&&Yt.setRequestHeader("Range","bytes="+cn+"-"+Pn),Yt.responseType="arraybuffer",Yt.overrideMimeType&&Yt.overrideMimeType("text/plain; charset=x-user-defined"),Yt.send(null),!(Yt.status>=200&&Yt.status<300||Yt.status===304))throw new Error("Couldn't load "+u+". Status: "+Yt.status);return Yt.response!==void 0?new Uint8Array(Yt.response||[]):yn(Yt.responseText||"")},wn=this;wn.setDataGetter(cn=>{var Pn=cn*$t,Yt=(cn+1)*$t-1;if(Yt=Math.min(Yt,we-1),typeof wn.chunks[cn]>"u"&&(wn.chunks[cn]=Bt(Pn,Yt)),typeof wn.chunks[cn]>"u")throw new Error("doXHR failed!");return wn.chunks[cn]}),(Rt||!we)&&($t=we=1,we=this.getter(0).length,$t=we,I("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=we,this._chunkSize=$t,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!r)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var R=new E,L={isDevice:!1,contents:R}}else var L={isDevice:!1,url:u};var k=T.createFile(a,l,L,p,y);L.contents?k.contents=L.contents:L.url&&(k.contents=null,k.url=L.url),Object.defineProperties(k,{usedBytes:{get:function(){return this.contents.length}}});var $={},ae=Object.keys(k.stream_ops);ae.forEach(be=>{var ge=k.stream_ops[be];$[be]=(...we)=>(T.forceLoadFile(k),ge(...we))});function he(be,ge,we,dt,Pt){var Rt=be.node.contents;if(Pt>=Rt.length)return 0;var $t=Math.min(Rt.length-Pt,dt);if(A($t>=0),Rt.slice)for(var Bt=0;Bt<$t;Bt++)ge[we+Bt]=Rt[Pt+Bt];else for(var Bt=0;Bt<$t;Bt++)ge[we+Bt]=Rt.get(Pt+Bt);return $t}return $.read=(be,ge,we,dt,Pt)=>(T.forceLoadFile(k),he(be,ge,we,dt,Pt)),$.mmap=(be,ge,we,dt,Pt)=>{T.forceLoadFile(k);var Rt=ue();if(!Rt)throw new T.ErrnoError(48);return he(be,ee,Rt,ge,we),{ptr:Rt,allocated:!0}},k.stream_ops=$,k},absolutePath(){at("FS.absolutePath has been removed; use PATH_FS.resolve instead")},createFolder(){at("FS.createFolder has been removed; use FS.mkdir instead")},createLink(){at("FS.createLink has been removed; use FS.symlink instead")},joinPath(){at("FS.joinPath has been removed; use PATH.join instead")},mmapAlloc(){at("FS.mmapAlloc has been replaced by the top level function mmapAlloc")},standardizePath(){at("FS.standardizePath has been removed; use PATH.normalize instead")}},Ge={DEFAULT_POLLMASK:5,calculateAt(a,l,u){if(Ut.isAbs(l))return l;var p;if(a===-100)p=T.cwd();else{var y=Ge.getStreamFromFD(a);p=y.path}if(l.length==0){if(!u)throw new T.ErrnoError(44);return p}return p+"/"+l},writeStat(a,l){le[a>>2]=l.dev,le[a+4>>2]=l.mode,Le[a+8>>2]=l.nlink,le[a+12>>2]=l.uid,le[a+16>>2]=l.gid,le[a+20>>2]=l.rdev,nt[a+24>>3]=BigInt(l.size),le[a+32>>2]=4096,le[a+36>>2]=l.blocks;var u=l.atime.getTime(),p=l.mtime.getTime(),y=l.ctime.getTime();return nt[a+40>>3]=BigInt(Math.floor(u/1e3)),Le[a+48>>2]=u%1e3*1e3*1e3,nt[a+56>>3]=BigInt(Math.floor(p/1e3)),Le[a+64>>2]=p%1e3*1e3*1e3,nt[a+72>>3]=BigInt(Math.floor(y/1e3)),Le[a+80>>2]=y%1e3*1e3*1e3,nt[a+88>>3]=BigInt(l.ino),0},writeStatFs(a,l){le[a+4>>2]=l.bsize,le[a+40>>2]=l.bsize,le[a+8>>2]=l.blocks,le[a+12>>2]=l.bfree,le[a+16>>2]=l.bavail,le[a+20>>2]=l.files,le[a+24>>2]=l.ffree,le[a+28>>2]=l.fsid,le[a+44>>2]=l.flags,le[a+36>>2]=l.namelen},doMsync(a,l,u,p,y){if(!T.isFile(l.node.mode))throw new T.ErrnoError(43);if(p&2)return 0;var E=xe.slice(a,a+u);T.msync(l,E,y,u,p)},getStreamFromFD(a){var l=T.getStreamChecked(a);return l},varargs:void 0,getStr(a){var l=tt(a);return l}};function Dt(a,l,u){try{var p=Ge.getStreamFromFD(a);if(A(!u),p.fd===l)return-28;if(l<0||l>=T.MAX_OPEN_FDS)return-8;var y=T.getStream(l);return y&&T.close(y),T.dupStream(p,l).fd}catch(E){if(typeof T>"u"||E.name!=="ErrnoError")throw E;return-E.errno}}var Zt=()=>{A(Ge.varargs!=null);var a=le[+Ge.varargs>>2];return Ge.varargs+=4,a},Ot=Zt;function Vt(a,l,u){Ge.varargs=u;try{var p=Ge.getStreamFromFD(a);switch(l){case 0:{var y=Zt();if(y<0)return-28;for(;T.streams[y];)y++;var E;return E=T.dupStream(p,y),E.fd}case 1:case 2:return 0;case 3:return p.flags;case 4:{var y=Zt();return p.flags|=y,0}case 12:{var y=Ot(),R=0;return ze[y+R>>1]=2,0}case 13:case 14:return 0}return-28}catch(L){if(typeof T>"u"||L.name!=="ErrnoError")throw L;return-L.errno}}function mn(a,l){try{return Ge.writeStat(l,T.fstat(a))}catch(u){if(typeof T>"u"||u.name!=="ErrnoError")throw u;return-u.errno}}function st(a,l,u){Ge.varargs=u;try{var p=Ge.getStreamFromFD(a);switch(l){case 21509:return p.tty?0:-59;case 21505:{if(!p.tty)return-59;if(p.tty.ops.ioctl_tcgets){var y=p.tty.ops.ioctl_tcgets(p),E=Ot();le[E>>2]=y.c_iflag||0,le[E+4>>2]=y.c_oflag||0,le[E+8>>2]=y.c_cflag||0,le[E+12>>2]=y.c_lflag||0;for(var R=0;R<32;R++)ee[E+R+17]=y.c_cc[R]||0;return 0}return 0}case 21510:case 21511:case 21512:return p.tty?0:-59;case 21506:case 21507:case 21508:{if(!p.tty)return-59;if(p.tty.ops.ioctl_tcsets){for(var E=Ot(),L=le[E>>2],k=le[E+4>>2],$=le[E+8>>2],ae=le[E+12>>2],he=[],R=0;R<32;R++)he.push(ee[E+R+17]);return p.tty.ops.ioctl_tcsets(p.tty,l,{c_iflag:L,c_oflag:k,c_cflag:$,c_lflag:ae,c_cc:he})}return 0}case 21519:{if(!p.tty)return-59;var E=Ot();return le[E>>2]=0,0}case 21520:return p.tty?-28:-59;case 21531:{var E=Ot();return T.ioctl(p,l,E)}case 21523:{if(!p.tty)return-59;if(p.tty.ops.ioctl_tiocgwinsz){var be=p.tty.ops.ioctl_tiocgwinsz(p.tty),E=Ot();ze[E>>1]=be[0],ze[E+2>>1]=be[1]}return 0}case 21524:return p.tty?0:-59;case 21515:return p.tty?0:-59;default:return-28}}catch(ge){if(typeof T>"u"||ge.name!=="ErrnoError")throw ge;return-ge.errno}}function bn(a,l){try{return a=Ge.getStr(a),Ge.writeStat(l,T.lstat(a))}catch(u){if(typeof T>"u"||u.name!=="ErrnoError")throw u;return-u.errno}}function kt(a,l,u,p){try{l=Ge.getStr(l);var y=p&256,E=p&4096;return p=p&-6401,A(!p,`unknown flags in __syscall_newfstatat: ${p}`),l=Ge.calculateAt(a,l,E),Ge.writeStat(u,y?T.lstat(l):T.stat(l))}catch(R){if(typeof T>"u"||R.name!=="ErrnoError")throw R;return-R.errno}}function Ni(a,l,u,p){Ge.varargs=p;try{l=Ge.getStr(l),l=Ge.calculateAt(a,l);var y=p?Zt():0;return T.open(l,u,y).fd}catch(E){if(typeof T>"u"||E.name!=="ErrnoError")throw E;return-E.errno}}function _n(a,l){try{return a=Ge.getStr(a),Ge.writeStat(l,T.stat(a))}catch(u){if(typeof T>"u"||u.name!=="ErrnoError")throw u;return-u.errno}}var zr=()=>at("native code called abort()"),qt=a=>{for(var l="";;){var u=xe[a++];if(!u)return l;l+=String.fromCharCode(u)}},zn={},At={},tn={},xn=class extends Error{constructor(l){super(l),this.name="BindingError"}},ht=a=>{throw new xn(a)};function sn(a,l,u={}){var p=l.name;if(a||ht(`type "${p}" must have a positive integer typeid pointer`),At.hasOwnProperty(a)){if(u.ignoreDuplicateRegistrations)return;ht(`Cannot register type '${p}' twice`)}if(At[a]=l,delete tn[a],zn.hasOwnProperty(a)){var y=zn[a];delete zn[a],y.forEach(E=>E())}}function nn(a,l,u={}){if(l.argPackAdvance===void 0)throw new TypeError("registerType registeredInstance requires argPackAdvance");return sn(a,l,u)}var ws=(a,l,u)=>{switch(l){case 1:return u?p=>ee[p]:p=>xe[p];case 2:return u?p=>ze[p>>1]:p=>et[p>>1];case 4:return u?p=>le[p>>2]:p=>Le[p>>2];case 8:return u?p=>nt[p>>3]:p=>pe[p>>3];default:throw new TypeError(`invalid integer width (${l}): ${a}`)}},xr=a=>{if(a===null)return"null";var l=typeof a;return l==="object"||l==="array"||l==="function"?a.toString():""+a},Su=(a,l,u,p)=>{if(l<u||l>p)throw new TypeError(`Passing a number "${xr(l)}" from JS side to C/C++ side to an argument of type "${a}", which is outside the valid range [${u}, ${p}]!`)},m0=(a,l,u,p,y)=>{l=qt(l);const E=p===0n;let R=L=>L;if(E){const L=u*8;R=k=>BigInt.asUintN(L,k),y=R(y)}nn(a,{name:l,fromWireType:R,toWireType:(L,k)=>{if(typeof k=="number")k=BigInt(k);else if(typeof k!="bigint")throw new TypeError(`Cannot convert "${xr(k)}" to ${this.name}`);return Su(l,k,p,y),k},argPackAdvance:mi,readValueFromPointer:ws(l,u,!E),destructorFunction:null})},mi=8,_0=(a,l,u,p)=>{l=qt(l),nn(a,{name:l,fromWireType:function(y){return!!y},toWireType:function(y,E){return E?u:p},argPackAdvance:mi,readValueFromPointer:function(y){return this.fromWireType(xe[y])},destructorFunction:null})},g0=a=>({count:a.count,deleteScheduled:a.deleteScheduled,preservePointerOnDelete:a.preservePointerOnDelete,ptr:a.ptr,ptrType:a.ptrType,smartPtr:a.smartPtr,smartPtrType:a.smartPtrType}),Bo=a=>{function l(u){return u.$$.ptrType.registeredClass.name}ht(l(a)+" instance already deleted")},zo=!1,Mu=a=>{},v0=a=>{a.smartPtr?a.smartPtrType.rawDestructor(a.smartPtr):a.ptrType.registeredClass.rawDestructor(a.ptr)},Eu=a=>{a.count.value-=1;var l=a.count.value===0;l&&v0(a)},wu=(a,l,u)=>{if(l===u)return a;if(u.baseClass===void 0)return null;var p=wu(a,l,u.baseClass);return p===null?null:u.downcast(p)},Tu={},y0={},b0=(a,l)=>{for(l===void 0&&ht("ptr should not be undefined");a.baseClass;)l=a.upcast(l),a=a.baseClass;return l},x0=(a,l)=>(l=b0(a,l),y0[l]),S0=class extends Error{constructor(l){super(l),this.name="InternalError"}},ma=a=>{throw new S0(a)},_a=(a,l)=>{(!l.ptrType||!l.ptr)&&ma("makeClassHandle requires ptr and ptrType");var u=!!l.smartPtrType,p=!!l.smartPtr;return u!==p&&ma("Both smartPtrType and smartPtr must be specified"),l.count={value:1},Ts(Object.create(a,{$$:{value:l,writable:!0}}))};function Au(a){var l=this.getPointee(a);if(!l)return this.destructor(a),null;var u=x0(this.registeredClass,l);if(u!==void 0){if(u.$$.count.value===0)return u.$$.ptr=l,u.$$.smartPtr=a,u.clone();var p=u.clone();return this.destructor(a),p}function y(){return this.isSmartPointer?_a(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:l,smartPtrType:this,smartPtr:a}):_a(this.registeredClass.instancePrototype,{ptrType:this,ptr:a})}var E=this.registeredClass.getActualType(l),R=Tu[E];if(!R)return y.call(this);var L;this.isConst?L=R.constPointerType:L=R.pointerType;var k=wu(l,this.registeredClass,L.registeredClass);return k===null?y.call(this):this.isSmartPointer?_a(L.registeredClass.instancePrototype,{ptrType:L,ptr:k,smartPtrType:this,smartPtr:a}):_a(L.registeredClass.instancePrototype,{ptrType:L,ptr:k})}var Ts=a=>typeof FinalizationRegistry>"u"?(Ts=l=>l,a):(zo=new FinalizationRegistry(l=>{console.warn(l.leakWarning),Eu(l.$$)}),Ts=l=>{var u=l.$$,p=!!u.smartPtr;if(p){var y={$$:u},E=u.ptrType.registeredClass,R=new Error(`Embind found a leaked C++ instance ${E.name} <${W(u.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);"captureStackTrace"in Error&&Error.captureStackTrace(R,Au),y.leakWarning=R.stack.replace(/^Error: /,""),zo.register(l,y,l)}return l},Mu=l=>zo.unregister(l),Ts(a)),M0=()=>{let a=ga.prototype;Object.assign(a,{isAliasOf(u){if(!(this instanceof ga)||!(u instanceof ga))return!1;var p=this.$$.ptrType.registeredClass,y=this.$$.ptr;u.$$=u.$$;for(var E=u.$$.ptrType.registeredClass,R=u.$$.ptr;p.baseClass;)y=p.upcast(y),p=p.baseClass;for(;E.baseClass;)R=E.upcast(R),E=E.baseClass;return p===E&&y===R},clone(){if(this.$$.ptr||Bo(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var u=Ts(Object.create(Object.getPrototypeOf(this),{$$:{value:g0(this.$$)}}));return u.$$.count.value+=1,u.$$.deleteScheduled=!1,u},delete(){this.$$.ptr||Bo(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&ht("Object already scheduled for deletion"),Mu(this),Eu(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||Bo(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&ht("Object already scheduled for deletion"),this.$$.deleteScheduled=!0,this}});const l=Symbol.dispose;l&&(a[l]=a.delete)};function ga(){}var va=(a,l)=>Object.defineProperty(l,"name",{value:a}),Ho=(a,l,u)=>{if(a[l].overloadTable===void 0){var p=a[l];a[l]=function(...y){return a[l].overloadTable.hasOwnProperty(y.length)||ht(`Function '${u}' called with an invalid number of arguments (${y.length}) - expects one of (${a[l].overloadTable})!`),a[l].overloadTable[y.length].apply(this,y)},a[l].overloadTable=[],a[l].overloadTable[p.argCount]=p}},Go=(a,l,u)=>{t.hasOwnProperty(a)?((u===void 0||t[a].overloadTable!==void 0&&t[a].overloadTable[u]!==void 0)&&ht(`Cannot register public name '${a}' twice`),Ho(t,a,a),t[a].overloadTable.hasOwnProperty(u)&&ht(`Cannot register multiple overloads of a function with the same number of arguments (${u})!`),t[a].overloadTable[u]=l):(t[a]=l,t[a].argCount=u)},E0=48,w0=57,T0=a=>{A(typeof a=="string"),a=a.replace(/[^a-zA-Z0-9_]/g,"$");var l=a.charCodeAt(0);return l>=E0&&l<=w0?`_${a}`:a};function A0(a,l,u,p,y,E,R,L){this.name=a,this.constructor=l,this.instancePrototype=u,this.rawDestructor=p,this.baseClass=y,this.getActualType=E,this.upcast=R,this.downcast=L,this.pureVirtualFunctions=[]}var ya=(a,l,u)=>{for(;l!==u;)l.upcast||ht(`Expected null or instance of ${u.name}, got an instance of ${l.name}`),a=l.upcast(a),l=l.baseClass;return a};function R0(a,l){if(l===null)return this.isReference&&ht(`null is not a valid ${this.name}`),0;l.$$||ht(`Cannot pass "${xr(l)}" as a ${this.name}`),l.$$.ptr||ht(`Cannot pass deleted object as a pointer of type ${this.name}`);var u=l.$$.ptrType.registeredClass,p=ya(l.$$.ptr,u,this.registeredClass);return p}function C0(a,l){var u;if(l===null)return this.isReference&&ht(`null is not a valid ${this.name}`),this.isSmartPointer?(u=this.rawConstructor(),a!==null&&a.push(this.rawDestructor,u),u):0;(!l||!l.$$)&&ht(`Cannot pass "${xr(l)}" as a ${this.name}`),l.$$.ptr||ht(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&l.$$.ptrType.isConst&&ht(`Cannot convert argument of type ${l.$$.smartPtrType?l.$$.smartPtrType.name:l.$$.ptrType.name} to parameter type ${this.name}`);var p=l.$$.ptrType.registeredClass;if(u=ya(l.$$.ptr,p,this.registeredClass),this.isSmartPointer)switch(l.$$.smartPtr===void 0&&ht("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:l.$$.smartPtrType===this?u=l.$$.smartPtr:ht(`Cannot convert argument of type ${l.$$.smartPtrType?l.$$.smartPtrType.name:l.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:u=l.$$.smartPtr;break;case 2:if(l.$$.smartPtrType===this)u=l.$$.smartPtr;else{var y=l.clone();u=this.rawShare(u,an.toHandle(()=>y.delete())),a!==null&&a.push(this.rawDestructor,u)}break;default:ht("Unsupporting sharing policy")}return u}function P0(a,l){if(l===null)return this.isReference&&ht(`null is not a valid ${this.name}`),0;l.$$||ht(`Cannot pass "${xr(l)}" as a ${this.name}`),l.$$.ptr||ht(`Cannot pass deleted object as a pointer of type ${this.name}`),l.$$.ptrType.isConst&&ht(`Cannot convert argument of type ${l.$$.ptrType.name} to parameter type ${this.name}`);var u=l.$$.ptrType.registeredClass,p=ya(l.$$.ptr,u,this.registeredClass);return p}function ba(a){return this.fromWireType(Le[a>>2])}var L0=()=>{Object.assign(xa.prototype,{getPointee(a){return this.rawGetPointee&&(a=this.rawGetPointee(a)),a},destructor(a){this.rawDestructor?.(a)},argPackAdvance:mi,readValueFromPointer:ba,fromWireType:Au})};function xa(a,l,u,p,y,E,R,L,k,$,ae){this.name=a,this.registeredClass=l,this.isReference=u,this.isConst=p,this.isSmartPointer=y,this.pointeeType=E,this.sharingPolicy=R,this.rawGetPointee=L,this.rawConstructor=k,this.rawShare=$,this.rawDestructor=ae,!y&&l.baseClass===void 0?p?(this.toWireType=R0,this.destructorFunction=null):(this.toWireType=P0,this.destructorFunction=null):this.toWireType=C0}var Ru=(a,l,u)=>{t.hasOwnProperty(a)||ma("Replacing nonexistent public symbol"),t[a].overloadTable!==void 0&&u!==void 0?t[a].overloadTable[u]=l:(t[a]=l,t[a].argCount=u)},Cu=[],Sa,Pe=a=>{var l=Cu[a];return l||(Cu[a]=l=Sa.get(a)),A(Sa.get(a)==l,"JavaScript-side Wasm function table mirror is out of date!"),l},_i=(a,l,u=!1)=>{A(!u,"Async bindings are only supported with JSPI."),a=qt(a);function p(){var E=Pe(l);return E}var y=p();return typeof y!="function"&&ht(`unknown function pointer with signature ${a}: ${l}`),y};class I0 extends Error{}var Pu=a=>{var l=Ku(a),u=qt(l);return vi(l),u},Sr=(a,l)=>{var u=[],p={};function y(E){if(!p[E]&&!At[E]){if(tn[E]){tn[E].forEach(y);return}u.push(E),p[E]=!0}}throw l.forEach(y),new I0(`${a}: `+u.map(Pu).join([", "]))},ri=(a,l,u)=>{a.forEach(L=>tn[L]=l);function p(L){var k=u(L);k.length!==a.length&&ma("Mismatched type converter count");for(var $=0;$<a.length;++$)nn(a[$],k[$])}var y=new Array(l.length),E=[],R=0;l.forEach((L,k)=>{At.hasOwnProperty(L)?y[k]=At[L]:(E.push(L),zn.hasOwnProperty(L)||(zn[L]=[]),zn[L].push(()=>{y[k]=At[L],++R,R===E.length&&p(y)}))}),E.length===0&&p(y)},D0=(a,l,u,p,y,E,R,L,k,$,ae,he,be)=>{ae=qt(ae),E=_i(y,E),L&&=_i(R,L),$&&=_i(k,$),be=_i(he,be);var ge=T0(ae);Go(ge,function(){Sr(`Cannot construct ${ae} due to unbound types`,[p])}),ri([a,l,u],p?[p]:[],we=>{we=we[0];var dt,Pt;p?(dt=we.registeredClass,Pt=dt.instancePrototype):Pt=ga.prototype;var Rt=va(ae,function(...Yt){if(Object.getPrototypeOf(this)!==$t)throw new xn(`Use 'new' to construct ${ae}`);if(Bt.constructor_body===void 0)throw new xn(`${ae} has no accessible constructor`);var wr=Bt.constructor_body[Yt.length];if(wr===void 0)throw new xn(`Tried to invoke ctor of ${ae} with invalid number of parameters (${Yt.length}) - expected (${Object.keys(Bt.constructor_body).toString()}) parameters instead!`);return wr.apply(this,Yt)}),$t=Object.create(Pt,{constructor:{value:Rt}});Rt.prototype=$t;var Bt=new A0(ae,Rt,$t,be,dt,E,L,$);Bt.baseClass&&(Bt.baseClass.__derivedClasses??=[],Bt.baseClass.__derivedClasses.push(Bt));var wn=new xa(ae,Bt,!0,!1,!1),cn=new xa(ae+"*",Bt,!1,!1,!1),Pn=new xa(ae+" const*",Bt,!1,!0,!1);return Tu[a]={pointerType:cn,constPointerType:Pn},Ru(ge,Rt),[wn,cn,Pn]})},Vo=a=>{for(;a.length;){var l=a.pop(),u=a.pop();u(l)}};function Lu(a){for(var l=1;l<a.length;++l)if(a[l]!==null&&a[l].destructorFunction===void 0)return!0;return!1}function N0(a,l,u,p,y){if(a<l||a>u){var E=l==u?l:`${l} to ${u}`;y(`function ${p} called with ${a} arguments, expected ${E}`)}}function F0(a,l,u,p){var y=Lu(a),E=a.length-2,R=[],L=["fn"];l&&L.push("thisWired");for(var k=0;k<E;++k)R.push(`arg${k}`),L.push(`arg${k}Wired`);R=R.join(","),L=L.join(",");var $=`return function (${R}) {
`;$+=`checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`,y&&($+=`var destructors = [];
`);var ae=y?"destructors":"null",he=["humanName","throwBindingError","invoker","fn","runDestructors","retType","classParam"];l&&($+=`var thisWired = classParam['toWireType'](${ae}, this);
`);for(var k=0;k<E;++k)$+=`var arg${k}Wired = argType${k}['toWireType'](${ae}, arg${k});
`,he.push(`argType${k}`);if($+=(u||p?"var rv = ":"")+`invoker(${L});
`,y)$+=`runDestructors(destructors);
`;else for(var k=l?1:2;k<a.length;++k){var be=k===1?"thisWired":"arg"+(k-2)+"Wired";a[k].destructorFunction!==null&&($+=`${be}_dtor(${be});
`,he.push(`${be}_dtor`))}return u&&($+=`var ret = retType['fromWireType'](rv);
return ret;
`),$+=`}
`,he.push("checkArgCount","minArgs","maxArgs"),$=`if (arguments.length !== ${he.length}){ throw new Error(humanName + "Expected ${he.length} closure arguments " + arguments.length + " given."); }
${$}`,[he,$]}function U0(a){for(var l=a.length-2,u=a.length-1;u>=2&&a[u].optional;--u)l--;return l}function Ma(a,l,u,p,y,E){var R=l.length;R<2&&ht("argTypes array size mismatch! Must at least get return value and 'this' types!"),A(!E,"Async bindings are only supported with JSPI.");for(var L=l[1]!==null&&u!==null,k=Lu(l),$=l[0].name!=="void",ae=R-2,he=U0(l),be=[a,ht,p,y,Vo,l[0],l[1]],ge=0;ge<R-2;++ge)be.push(l[ge+2]);if(!k)for(var ge=L?1:2;ge<l.length;++ge)l[ge].destructorFunction!==null&&be.push(l[ge].destructorFunction);be.push(N0,he,ae);let[we,dt]=F0(l,L,$,E);var Pt=new Function(...we,dt)(...be);return va(a,Pt)}var Ea=(a,l)=>{for(var u=[],p=0;p<a;p++)u.push(Le[l+p*4>>2]);return u},Wo=a=>{a=a.trim();const l=a.indexOf("(");return l===-1?a:(A(a.endsWith(")"),"Parentheses for argument names should match."),a.slice(0,l))},O0=(a,l,u,p,y,E,R,L,k)=>{var $=Ea(u,p);l=qt(l),l=Wo(l),E=_i(y,E,L),ri([],[a],ae=>{ae=ae[0];var he=`${ae.name}.${l}`;function be(){Sr(`Cannot call ${he} due to unbound types`,$)}l.startsWith("@@")&&(l=Symbol[l.substring(2)]);var ge=ae.registeredClass.constructor;return ge[l]===void 0?(be.argCount=u-1,ge[l]=be):(Ho(ge,l,he),ge[l].overloadTable[u-1]=be),ri([],$,we=>{var dt=[we[0],null].concat(we.slice(1)),Pt=Ma(he,dt,null,E,R,L);if(ge[l].overloadTable===void 0?(Pt.argCount=u-1,ge[l]=Pt):ge[l].overloadTable[u-1]=Pt,ae.registeredClass.__derivedClasses)for(const Rt of ae.registeredClass.__derivedClasses)Rt.constructor.hasOwnProperty(l)||(Rt.constructor[l]=Pt);return[]}),[]})},k0=(a,l,u,p,y,E)=>{A(l>0);var R=Ea(l,u);y=_i(p,y),ri([],[a],L=>{L=L[0];var k=`constructor ${L.name}`;if(L.registeredClass.constructor_body===void 0&&(L.registeredClass.constructor_body=[]),L.registeredClass.constructor_body[l-1]!==void 0)throw new xn(`Cannot register multiple constructors with identical number of parameters (${l-1}) for class '${L.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return L.registeredClass.constructor_body[l-1]=()=>{Sr(`Cannot construct ${L.name} due to unbound types`,R)},ri([],R,$=>($.splice(1,0,null),L.registeredClass.constructor_body[l-1]=Ma(k,$,null,y,E),[])),[]})},B0=(a,l,u,p,y,E,R,L,k,$)=>{var ae=Ea(u,p);l=qt(l),l=Wo(l),E=_i(y,E,k),ri([],[a],he=>{he=he[0];var be=`${he.name}.${l}`;l.startsWith("@@")&&(l=Symbol[l.substring(2)]),L&&he.registeredClass.pureVirtualFunctions.push(l);function ge(){Sr(`Cannot call ${be} due to unbound types`,ae)}var we=he.registeredClass.instancePrototype,dt=we[l];return dt===void 0||dt.overloadTable===void 0&&dt.className!==he.name&&dt.argCount===u-2?(ge.argCount=u-2,ge.className=he.name,we[l]=ge):(Ho(we,l,be),we[l].overloadTable[u-2]=ge),ri([],ae,Pt=>{var Rt=Ma(be,Pt,he,E,R,k);return we[l].overloadTable===void 0?(Rt.argCount=u-2,we[l]=Rt):we[l].overloadTable[u-2]=Rt,[]}),[]})},Iu=(a,l,u)=>(a instanceof Object||ht(`${u} with invalid "this": ${a}`),a instanceof l.registeredClass.constructor||ht(`${u} incompatible with "this" of type ${a.constructor.name}`),a.$$.ptr||ht(`cannot call emscripten binding method ${u} on deleted object`),ya(a.$$.ptr,a.$$.ptrType.registeredClass,l.registeredClass)),z0=(a,l,u,p,y,E,R,L,k,$)=>{l=qt(l),y=_i(p,y),ri([],[a],ae=>{ae=ae[0];var he=`${ae.name}.${l}`,be={get(){Sr(`Cannot access ${he} due to unbound types`,[u,R])},enumerable:!0,configurable:!0};return k?be.set=()=>Sr(`Cannot access ${he} due to unbound types`,[u,R]):be.set=ge=>ht(he+" is a read-only property"),Object.defineProperty(ae.registeredClass.instancePrototype,l,be),ri([],k?[u,R]:[u],ge=>{var we=ge[0],dt={get(){var Rt=Iu(this,ae,he+" getter");return we.fromWireType(y(E,Rt))},enumerable:!0};if(k){k=_i(L,k);var Pt=ge[1];dt.set=function(Rt){var $t=Iu(this,ae,he+" setter"),Bt=[];k($,$t,Pt.toWireType(Bt,Rt)),Vo(Bt)}}return Object.defineProperty(ae.registeredClass.instancePrototype,l,dt),[]}),[]})},H0=(a,l,u)=>{a=qt(a),ri([],[l],p=>(p=p[0],t[a]=p.fromWireType(u),[]))},Du=[],gi=[0,1,,1,null,1,!0,1,!1,1],Xo=a=>{a>9&&--gi[a+1]===0&&(A(gi[a]!==void 0,"Decref for unallocated handle."),gi[a]=void 0,Du.push(a))},an={toValue:a=>(a||ht(`Cannot use deleted val. handle = ${a}`),A(a===2||gi[a]!==void 0&&a%2===0,`invalid handle: ${a}`),gi[a]),toHandle:a=>{switch(a){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{const l=Du.pop()||gi.length;return gi[l]=a,gi[l+1]=1,l}}}},Nu={name:"emscripten::val",fromWireType:a=>{var l=an.toValue(a);return Xo(a),l},toWireType:(a,l)=>an.toHandle(l),argPackAdvance:mi,readValueFromPointer:ba,destructorFunction:null},Fu=a=>nn(a,Nu),G0=(a,l,u)=>{switch(l){case 1:return u?function(p){return this.fromWireType(ee[p])}:function(p){return this.fromWireType(xe[p])};case 2:return u?function(p){return this.fromWireType(ze[p>>1])}:function(p){return this.fromWireType(et[p>>1])};case 4:return u?function(p){return this.fromWireType(le[p>>2])}:function(p){return this.fromWireType(Le[p>>2])};default:throw new TypeError(`invalid integer width (${l}): ${a}`)}},V0=(a,l,u,p)=>{l=qt(l);function y(){}y.values={},nn(a,{name:l,constructor:y,fromWireType:function(E){return this.constructor.values[E]},toWireType:(E,R)=>R.value,argPackAdvance:mi,readValueFromPointer:G0(l,u,p),destructorFunction:null}),Go(l,y)},As=(a,l)=>{var u=At[a];return u===void 0&&ht(`${l} has unknown type ${Pu(a)}`),u},W0=(a,l,u)=>{var p=As(a,"enum");l=qt(l);var y=p.constructor,E=Object.create(p.constructor.prototype,{value:{value:u},constructor:{value:va(`${p.name}_${l}`,function(){})}});y.values[u]=E,y[l]=E},X0=(a,l)=>{switch(l){case 4:return function(u){return this.fromWireType(Ft[u>>2])};case 8:return function(u){return this.fromWireType(lt[u>>3])};default:throw new TypeError(`invalid float width (${l}): ${a}`)}},j0=(a,l,u)=>{l=qt(l),nn(a,{name:l,fromWireType:p=>p,toWireType:(p,y)=>{if(typeof y!="number"&&typeof y!="boolean")throw new TypeError(`Cannot convert ${xr(y)} to ${this.name}`);return y},argPackAdvance:mi,readValueFromPointer:X0(l,u),destructorFunction:null})},q0=(a,l,u,p,y,E,R,L)=>{var k=Ea(l,u);a=qt(a),a=Wo(a),y=_i(p,y,R),Go(a,function(){Sr(`Cannot call ${a} due to unbound types`,k)},l-1),ri([],k,$=>{var ae=[$[0],null].concat($.slice(1));return Ru(a,Ma(a,ae,null,y,E,R),l-1),[]})},Y0=(a,l,u,p,y)=>{l=qt(l);const E=p===0;let R=k=>k;if(E){var L=32-8*u;R=k=>k<<L>>>L,y=R(y)}nn(a,{name:l,fromWireType:R,toWireType:(k,$)=>{if(typeof $!="number"&&typeof $!="boolean")throw new TypeError(`Cannot convert "${xr($)}" to ${l}`);return Su(l,$,p,y),$},argPackAdvance:mi,readValueFromPointer:ws(l,u,p!==0),destructorFunction:null})},K0=(a,l,u)=>{var p=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],y=p[l];function E(R){var L=Le[R>>2],k=Le[R+4>>2];return new y(ee.buffer,k,L)}u=qt(u),nn(a,{name:u,fromWireType:E,argPackAdvance:mi,readValueFromPointer:E},{ignoreDuplicateRegistrations:!0})},$0=Object.assign({optional:!0},Nu),Z0=(a,l)=>{nn(a,$0)},Mr=(a,l,u)=>(A(typeof u=="number","stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),br(a,xe,l,u)),J0=(a,l)=>{l=qt(l),nn(a,{name:l,fromWireType(u){for(var p=Le[u>>2],y=u+4,E,R,L=y,R=0;R<=p;++R){var k=y+R;if(R==p||xe[k]==0){var $=k-L,ae=tt(L,$);E===void 0?E=ae:(E+="\0",E+=ae),L=k+1}}return vi(u),E},toWireType(u,p){p instanceof ArrayBuffer&&(p=new Uint8Array(p));var y,E=typeof p=="string";E||ArrayBuffer.isView(p)&&p.BYTES_PER_ELEMENT==1||ht("Cannot pass non-string to std::string"),E?y=ii(p):y=p.length;var R=Yo(4+y+1),L=R+4;return Le[R>>2]=y,E?Mr(p,L,y+1):xe.set(p,L),u!==null&&u.push(vi,R),R},argPackAdvance:mi,readValueFromPointer:ba,destructorFunction(u){vi(u)}})},Uu=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,Q0=(a,l)=>{A(a%2==0,"Pointer passed to UTF16ToString must be aligned to two bytes!");for(var u=a>>1,p=u+l/2,y=u;!(y>=p)&&et[y];)++y;if(y-u>16&&Uu)return Uu.decode(et.subarray(u,y));for(var E="",R=u;!(R>=p);++R){var L=et[R];if(L==0)break;E+=String.fromCharCode(L)}return E},ep=(a,l,u)=>{if(A(l%2==0,"Pointer passed to stringToUTF16 must be aligned to two bytes!"),A(typeof u=="number","stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),u??=2147483647,u<2)return 0;u-=2;for(var p=l,y=u<a.length*2?u/2:a.length,E=0;E<y;++E){var R=a.charCodeAt(E);ze[l>>1]=R,l+=2}return ze[l>>1]=0,l-p},tp=a=>a.length*2,np=(a,l)=>{A(a%4==0,"Pointer passed to UTF32ToString must be aligned to four bytes!");for(var u="",p=0;!(p>=l/4);p++){var y=le[a+p*4>>2];if(!y)break;u+=String.fromCodePoint(y)}return u},ip=(a,l,u)=>{if(A(l%4==0,"Pointer passed to stringToUTF32 must be aligned to four bytes!"),A(typeof u=="number","stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),u??=2147483647,u<4)return 0;for(var p=l,y=p+u-4,E=0;E<a.length;++E){var R=a.codePointAt(E);if(R>65535&&E++,le[l>>2]=R,l+=4,l+4>y)break}return le[l>>2]=0,l-p},rp=a=>{for(var l=0,u=0;u<a.length;++u){var p=a.codePointAt(u);p>65535&&u++,l+=4}return l},sp=(a,l,u)=>{u=qt(u);var p,y,E,R;l===2?(p=Q0,y=ep,R=tp,E=L=>et[L>>1]):l===4&&(p=np,y=ip,R=rp,E=L=>Le[L>>2]),nn(a,{name:u,fromWireType:L=>{for(var k=Le[L>>2],$,ae=L+4,he=0;he<=k;++he){var be=L+4+he*l;if(he==k||E(be)==0){var ge=be-ae,we=p(ae,ge);$===void 0?$=we:($+="\0",$+=we),ae=be+l}}return vi(L),$},toWireType:(L,k)=>{typeof k!="string"&&ht(`Cannot pass non-string to C++ string type ${u}`);var $=R(k),ae=Yo(4+$+l);return Le[ae>>2]=$/l,y(k,ae+4,$+l),L!==null&&L.push(vi,ae),ae},argPackAdvance:mi,readValueFromPointer:ba,destructorFunction(L){vi(L)}})},ap=(a,l)=>{Fu(a)},op=(a,l)=>{l=qt(l),nn(a,{isVoid:!0,name:l,argPackAdvance:0,fromWireType:()=>{},toWireType:(u,p)=>{}})},lp=()=>{throw new q},Ou=(a,l,u)=>{var p=[],y=a.toWireType(p,u);return p.length&&(Le[l>>2]=an.toHandle(p)),y},cp=(a,l,u)=>(a=an.toValue(a),l=As(l,"emval::as"),Ou(l,u,a)),up=(a,l)=>(a=an.toValue(a),l=As(l,"emval::as"),l.toWireType(null,a)),wa=[],hp=(a,l,u,p)=>(a=wa[a],l=an.toValue(l),a(null,l,u,p)),dp={},jo=a=>{var l=dp[a];return l===void 0?qt(a):l},fp=(a,l,u,p,y)=>(a=wa[a],l=an.toValue(l),u=jo(u),a(l,l[u],p,y)),ku=()=>globalThis,pp=a=>a===0?an.toHandle(ku()):(a=jo(a),an.toHandle(ku()[a])),mp=a=>{var l=wa.length;return wa.push(a),l},_p=(a,l)=>{for(var u=new Array(a),p=0;p<a;++p)u[p]=As(Le[l+p*4>>2],`parameter ${p}`);return u},gp=(a,l,u)=>{var p=_p(a,l),y=p.shift();a--;var E=`return function (obj, func, destructorsRef, args) {
`,R=0,L=[];u===0&&L.push("obj");for(var k=["retType"],$=[y],ae=0;ae<a;++ae)L.push(`arg${ae}`),k.push(`argType${ae}`),$.push(p[ae]),E+=`  var arg${ae} = argType${ae}.readValueFromPointer(args${R?"+"+R:""});
`,R+=p[ae].argPackAdvance;var he=u===1?"new func":"func.call";E+=`  var rv = ${he}(${L.join(", ")});
`,y.isVoid||(k.push("emval_returnValue"),$.push(Ou),E+=`  return emval_returnValue(retType, destructorsRef, rv);
`),E+=`};
`;var be=new Function(...k,E)(...$),ge=`methodCaller<(${p.map(we=>we.name).join(", ")}) => ${y.name}>`;return mp(va(ge,be))},vp=(a,l)=>(a=an.toValue(a),l=an.toValue(l),an.toHandle(a[l])),yp=a=>{a>9&&(gi[a+1]+=1)},bp=a=>(a=an.toValue(a),typeof a=="number"),xp=a=>(a=an.toValue(a),typeof a=="string"),Sp=()=>an.toHandle([]),Mp=a=>an.toHandle(jo(a)),Ep=a=>{var l=an.toValue(a);Vo(l),Xo(a)},wp=(a,l)=>{a=As(a,"_emval_take_value");var u=a.readValueFromPointer(l);return an.toHandle(u)},Tp=a=>{throw a=an.toValue(a),a},Ap=a=>a%4===0&&(a%100!==0||a%400===0),Rp=[0,31,60,91,121,152,182,213,244,274,305,335],Cp=[0,31,59,90,120,151,181,212,243,273,304,334],Bu=a=>{var l=Ap(a.getFullYear()),u=l?Rp:Cp,p=u[a.getMonth()]+a.getDate()-1;return p},Pp=9007199254740992,Lp=-9007199254740992,zu=a=>a<Lp||a>Pp?NaN:Number(a);function Ip(a,l){a=zu(a);var u=new Date(a*1e3);le[l>>2]=u.getSeconds(),le[l+4>>2]=u.getMinutes(),le[l+8>>2]=u.getHours(),le[l+12>>2]=u.getDate(),le[l+16>>2]=u.getMonth(),le[l+20>>2]=u.getFullYear()-1900,le[l+24>>2]=u.getDay();var p=Bu(u)|0;le[l+28>>2]=p,le[l+36>>2]=-(u.getTimezoneOffset()*60);var y=new Date(u.getFullYear(),0,1),E=new Date(u.getFullYear(),6,1).getTimezoneOffset(),R=y.getTimezoneOffset(),L=(E!=R&&u.getTimezoneOffset()==Math.min(R,E))|0;le[l+32>>2]=L}var Dp=function(a){var l=(()=>{var u=new Date(le[a+20>>2]+1900,le[a+16>>2],le[a+12>>2],le[a+8>>2],le[a+4>>2],le[a>>2],0),p=le[a+32>>2],y=u.getTimezoneOffset(),E=new Date(u.getFullYear(),0,1),R=new Date(u.getFullYear(),6,1).getTimezoneOffset(),L=E.getTimezoneOffset(),k=Math.min(L,R);if(p<0)le[a+32>>2]=+(R!=L&&k==y);else if(p>0!=(k==y)){var $=Math.max(L,R),ae=p>0?k:$;u.setTime(u.getTime()+(ae-y)*6e4)}le[a+24>>2]=u.getDay();var he=Bu(u)|0;le[a+28>>2]=he,le[a>>2]=u.getSeconds(),le[a+4>>2]=u.getMinutes(),le[a+8>>2]=u.getHours(),le[a+12>>2]=u.getDate(),le[a+16>>2]=u.getMonth(),le[a+20>>2]=u.getYear();var be=u.getTime();return isNaN(be)?-1:be/1e3})();return BigInt(l)},Np=(a,l,u,p)=>{var y=new Date().getFullYear(),E=new Date(y,0,1),R=new Date(y,6,1),L=E.getTimezoneOffset(),k=R.getTimezoneOffset(),$=Math.max(L,k);Le[a>>2]=$*60,le[l>>2]=+(L!=k);var ae=ge=>{var we=ge>=0?"-":"+",dt=Math.abs(ge),Pt=String(Math.floor(dt/60)).padStart(2,"0"),Rt=String(dt%60).padStart(2,"0");return`UTC${we}${Pt}${Rt}`},he=ae(L),be=ae(k);A(he),A(be),A(ii(he)<=16,`timezone name truncated to fit in TZNAME_MAX (${he})`),A(ii(be)<=16,`timezone name truncated to fit in TZNAME_MAX (${be})`),k<L?(Mr(he,u,17),Mr(be,p,17)):(Mr(he,p,17),Mr(be,u,17))},Hu=()=>performance.now(),Gu=()=>Date.now(),Fp=a=>a>=0&&a<=3;function Up(a,l,u){if(!Fp(a))return 28;var p;a===0?p=Gu():p=Hu();var y=Math.round(p*1e3*1e3);return nt[u>>3]=BigInt(y),0}var Ta=[],Op=(a,l)=>{A(Array.isArray(Ta)),A(l%16==0),Ta.length=0;for(var u;u=xe[a++];){var p=String.fromCharCode(u),y=["d","f","i","p"];y.push("j"),A(y.includes(p),`Invalid character ${u}("${p}") in readEmAsmArgs! Use only [${y}], and do not specify "v" for void return argument.`);var E=u!=105;E&=u!=112,l+=E&&l%8?4:0,Ta.push(u==112?Le[l>>2]:u==106?nt[l>>3]:u==105?le[l>>2]:lt[l>>3]),l+=E?8:4}return Ta},kp=(a,l,u)=>{var p=Op(l,u);return A(Yu.hasOwnProperty(a),`No EM_ASM constant found at address ${a}.  The loaded WebAssembly file is likely out of sync with the generated JavaScript.`),Yu[a](...p)},Bp=(a,l,u)=>kp(a,l,u),Vu=()=>2147483648,zp=()=>Vu(),Hp=(a,l)=>(A(l,"alignment argument is required"),Math.ceil(a/l)*l),Gp=a=>{var l=rt.buffer,u=(a-l.byteLength+65535)/65536|0;try{return rt.grow(u),Me(),1}catch(p){F(`growMemory: Attempted to grow heap from ${l.byteLength} bytes to ${a} bytes, but got error: ${p}`)}},Vp=a=>{var l=xe.length;a>>>=0,A(a>l);var u=Vu();if(a>u)return F(`Cannot enlarge memory, requested ${a} bytes, but the limit is ${u} bytes!`),!1;for(var p=1;p<=4;p*=2){var y=l*(1+.2/p);y=Math.min(y,a+100663296);var E=Math.min(u,Hp(Math.max(a,y),65536)),R=Gp(E);if(R)return!0}return F(`Failed to grow the heap from ${l} bytes to ${E} bytes, not enough memory!`),!1},qo={},Wp=()=>h||"./this.program",Rs=()=>{if(!Rs.strings){var a=(typeof navigator=="object"&&navigator.language||"C").replace("-","_")+".UTF-8",l={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:a,_:Wp()};for(var u in qo)qo[u]===void 0?delete l[u]:l[u]=qo[u];var p=[];for(var u in l)p.push(`${u}=${l[u]}`);Rs.strings=p}return Rs.strings},Xp=(a,l)=>{var u=0,p=0;for(var y of Rs()){var E=l+u;Le[a+p>>2]=E,u+=Mr(y,E,1/0)+1,p+=4}return 0},jp=(a,l)=>{var u=Rs();Le[a>>2]=u.length;var p=0;for(var y of u)p+=ii(y)+1;return Le[l>>2]=p,0},Wu=0,Xu=()=>ke||Wu>0,qp=a=>{Xu()||(t.onExit?.(a),U=!0),d(a,new Ce(a))},Yp=(a,l)=>{if(cg(),Xu()&&!l){var u=`program exited (with status: ${a}), but keepRuntimeAlive() is set (counter=${Wu}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;Ye?.(u),F(u)}qp(a)},Kp=Yp;function $p(a){try{var l=Ge.getStreamFromFD(a);return T.close(l),0}catch(u){if(typeof T>"u"||u.name!=="ErrnoError")throw u;return u.errno}}var Zp=(a,l,u,p)=>{for(var y=0,E=0;E<u;E++){var R=Le[l>>2],L=Le[l+4>>2];l+=8;var k=T.read(a,ee,R,L,p);if(k<0)return-1;if(y+=k,k<L)break}return y};function Jp(a,l,u,p){try{var y=Ge.getStreamFromFD(a),E=Zp(y,l,u);return Le[p>>2]=E,0}catch(R){if(typeof T>"u"||R.name!=="ErrnoError")throw R;return R.errno}}function Qp(a,l,u,p){l=zu(l);try{if(isNaN(l))return 61;var y=Ge.getStreamFromFD(a);return T.llseek(y,l,u),nt[p>>3]=BigInt(y.position),y.getdents&&l===0&&u===0&&(y.getdents=null),0}catch(E){if(typeof T>"u"||E.name!=="ErrnoError")throw E;return E.errno}}var em=(a,l,u,p)=>{for(var y=0,E=0;E<u;E++){var R=Le[l>>2],L=Le[l+4>>2];l+=8;var k=T.write(a,ee,R,L,p);if(k<0)return-1;if(y+=k,k<L)break}return y};function tm(a,l,u,p){try{var y=Ge.getStreamFromFD(a),E=em(y,l,u);return Le[p>>2]=E,0}catch(R){if(typeof T>"u"||R.name!=="ErrnoError")throw R;return R.errno}}var nm=a=>a,im=a=>{var l=t["_"+a];return A(l,"Cannot call unknown function "+a+", make sure it is exported"),l},rm=(a,l)=>{A(a.length>=0,"writeArrayToMemory array must have a length (should be an array or typed array)"),ee.set(a,l)},Aa=a=>eh(a),sm=a=>{var l=ii(a)+1,u=Aa(l);return Mr(a,u,l),u},ju=(a,l,u,p,y)=>{var E={string:we=>{var dt=0;return we!=null&&we!==0&&(dt=sm(we)),dt},array:we=>{var dt=Aa(we.length);return rm(we,dt),dt}};function R(we){return l==="string"?tt(we):l==="boolean"?!!we:we}var L=im(a),k=[],$=0;if(A(l!=="array",'Return type should not be "array".'),p)for(var ae=0;ae<p.length;ae++){var he=E[u[ae]];he?($===0&&($=G()),k[ae]=he(p[ae])):k[ae]=p[ae]}var be=L(...k);function ge(we){return $!==0&&X($),R(we)}return be=ge(be),be},am=(a,l,u,p)=>(...y)=>ju(a,l,u,y),om=(...a)=>T.createPath(...a),lm=(...a)=>T.unlink(...a),cm=(...a)=>T.createLazyFile(...a),um=(...a)=>T.createDevice(...a),hm=a=>Ra(a),dm=a=>Zo(a),fm=a=>{var l=G(),u=Aa(4),p=Aa(4);nh(a,u,p);var y=Le[u>>2],E=Le[p>>2],R=tt(y);vi(y);var L;return E&&(L=tt(E),vi(E)),X(l),[R,L]},qu=a=>fm(a);T.createPreloadedFile=Qe,T.staticInit(),M0(),L0(),A(gi.length===10),t.noExitRuntime&&(ke=t.noExitRuntime),t.preloadPlugins&&(te=t.preloadPlugins),t.print&&(I=t.print),t.printErr&&(F=t.printErr),t.wasmBinary&&(D=t.wasmBinary),_m(),t.arguments&&t.arguments,t.thisProgram&&(h=t.thisProgram),A(typeof t.memoryInitializerPrefixURL>"u","Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"),A(typeof t.pthreadMainPrefixURL>"u","Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"),A(typeof t.cdInitializerPrefixURL>"u","Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"),A(typeof t.filePackagePrefixURL>"u","Module.filePackagePrefixURL option was removed, use Module.locateFile instead"),A(typeof t.read>"u","Module.read option was removed"),A(typeof t.readAsync>"u","Module.readAsync option was removed (modify readAsync in JS)"),A(typeof t.readBinary>"u","Module.readBinary option was removed (modify readBinary in JS)"),A(typeof t.setWindowTitle>"u","Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"),A(typeof t.TOTAL_MEMORY>"u","Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"),A(typeof t.ENVIRONMENT>"u","Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"),A(typeof t.STACK_SIZE>"u","STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"),A(typeof t.wasmMemory>"u","Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"),A(typeof t.INITIAL_MEMORY>"u","Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"),t.addRunDependency=pt,t.removeRunDependency=V,t.ccall=ju,t.cwrap=am,t.FS_createPreloadedFile=Qe,t.FS_unlink=lm,t.FS_createPath=om,t.FS_createDevice=um,t.FS=T,t.FS_createDataFile=J,t.FS_createLazyFile=cm,t.MEMFS=S;var pm=["writeI53ToI64","writeI53ToI64Clamped","writeI53ToI64Signaling","writeI53ToU64Clamped","writeI53ToU64Signaling","readI53FromI64","readI53FromU64","convertI32PairToI53","convertI32PairToI53Checked","convertU32PairToI53","getTempRet0","zeroMemory","withStackSave","inetPton4","inetNtop4","inetPton6","inetNtop6","readSockaddr","writeSockaddr","emscriptenLog","runMainThreadEmAsm","jstoi_q","autoResumeAudioContext","getDynCaller","dynCall","handleException","runtimeKeepalivePush","runtimeKeepalivePop","callUserCallback","maybeExit","asmjsMangle","HandleAllocator","getNativeTypeSize","addOnInit","addOnPostCtor","addOnPreMain","addOnExit","STACK_SIZE","STACK_ALIGN","POINTER_SIZE","ASSERTIONS","uleb128Encode","sigToWasmTypes","generateFuncType","convertJsFunctionToWasm","getEmptyTableSlot","updateTableMap","getFunctionAddress","addFunction","removeFunction","reallyNegative","unSign","strLen","reSign","formatString","intArrayToString","stringToAscii","stringToNewUTF8","registerKeyEventCallback","maybeCStringToJsString","findEventTarget","getBoundingClientRect","fillMouseEventData","registerMouseEventCallback","registerWheelEventCallback","registerUiEventCallback","registerFocusEventCallback","fillDeviceOrientationEventData","registerDeviceOrientationEventCallback","fillDeviceMotionEventData","registerDeviceMotionEventCallback","screenOrientation","fillOrientationChangeEventData","registerOrientationChangeEventCallback","fillFullscreenChangeEventData","registerFullscreenChangeEventCallback","JSEvents_requestFullscreen","JSEvents_resizeCanvasForFullscreen","registerRestoreOldStyle","hideEverythingExceptGivenElement","restoreHiddenElements","setLetterbox","softFullscreenResizeWebGLRenderTarget","doRequestFullscreen","fillPointerlockChangeEventData","registerPointerlockChangeEventCallback","registerPointerlockErrorEventCallback","requestPointerLock","fillVisibilityChangeEventData","registerVisibilityChangeEventCallback","registerTouchEventCallback","fillGamepadEventData","registerGamepadEventCallback","registerBeforeUnloadEventCallback","fillBatteryEventData","battery","registerBatteryEventCallback","setCanvasElementSize","getCanvasElementSize","jsStackTrace","getCallstack","convertPCtoSourceLocation","wasiRightsToMuslOFlags","wasiOFlagsToMuslOFlags","safeSetTimeout","setImmediateWrapped","safeRequestAnimationFrame","clearImmediateWrapped","registerPostMainLoop","registerPreMainLoop","getPromise","makePromise","idsToPromises","makePromiseCallback","Browser_asyncPrepareDataCounter","arraySum","addDays","getSocketFromFD","getSocketAddress","FS_mkdirTree","_setNetworkCallback","heapObjectForWebGLType","toTypedArrayIndex","webgl_enable_ANGLE_instanced_arrays","webgl_enable_OES_vertex_array_object","webgl_enable_WEBGL_draw_buffers","webgl_enable_WEBGL_multi_draw","webgl_enable_EXT_polygon_offset_clamp","webgl_enable_EXT_clip_control","webgl_enable_WEBGL_polygon_mode","emscriptenWebGLGet","computeUnpackAlignedImageSize","colorChannelsInGlTextureFormat","emscriptenWebGLGetTexPixelData","emscriptenWebGLGetUniform","webglGetUniformLocation","webglPrepareUniformLocationsBeforeFirstUse","webglGetLeftBracePos","emscriptenWebGLGetVertexAttrib","__glGetActiveAttribOrUniform","writeGLArray","registerWebGlEventCallback","runAndAbortIfError","ALLOC_NORMAL","ALLOC_STACK","allocate","writeStringToMemory","writeAsciiToMemory","demangle","stackTrace","getFunctionArgsName","createJsInvokerSignature","PureVirtualError","registerInheritedInstance","unregisterInheritedInstance","getInheritedInstanceCount","getLiveInheritedInstances","setDelayFunction","count_emval_handles"];pm.forEach(ce);var mm=["run","out","err","callMain","abort","wasmMemory","wasmExports","HEAPF32","HEAPF64","HEAP8","HEAPU8","HEAP16","HEAPU16","HEAP32","HEAPU32","HEAP64","HEAPU64","writeStackCookie","checkStackCookie","INT53_MAX","INT53_MIN","bigintToI53Checked","stackSave","stackRestore","stackAlloc","setTempRet0","ptrToString","exitJS","getHeapMax","growMemory","ENV","ERRNO_CODES","strError","DNS","Protocols","Sockets","timers","warnOnce","readEmAsmArgsArray","readEmAsmArgs","runEmAsmFunction","getExecutableName","keepRuntimeAlive","asyncLoad","alignMemory","mmapAlloc","wasmTable","getUniqueRunDependency","noExitRuntime","addOnPreRun","addOnPostRun","freeTableIndexes","functionsInTableMap","setValue","getValue","PATH","PATH_FS","UTF8Decoder","UTF8ArrayToString","UTF8ToString","stringToUTF8Array","stringToUTF8","lengthBytesUTF8","intArrayFromString","AsciiToString","UTF16Decoder","UTF16ToString","stringToUTF16","lengthBytesUTF16","UTF32ToString","stringToUTF32","lengthBytesUTF32","stringToUTF8OnStack","writeArrayToMemory","JSEvents","specialHTMLTargets","findCanvasEventTarget","currentFullscreenStrategy","restoreOldWindowedStyle","UNWIND_CACHE","ExitStatus","getEnvStrings","checkWasiClock","doReadv","doWritev","initRandomFill","randomFill","emSetImmediate","emClearImmediate_deps","emClearImmediate","promiseMap","uncaughtExceptionCount","exceptionLast","exceptionCaught","ExceptionInfo","findMatchingCatch","getExceptionMessageCommon","Browser","requestFullscreen","requestFullScreen","setCanvasSize","getUserMedia","createContext","getPreloadedImageData__data","wget","MONTH_DAYS_REGULAR","MONTH_DAYS_LEAP","MONTH_DAYS_REGULAR_CUMULATIVE","MONTH_DAYS_LEAP_CUMULATIVE","isLeapYear","ydayFromDate","SYSCALLS","preloadPlugins","FS_modeStringToFlags","FS_getMode","FS_stdin_getChar_buffer","FS_stdin_getChar","FS_readFile","FS_root","FS_mounts","FS_devices","FS_streams","FS_nextInode","FS_nameTable","FS_currentPath","FS_initialized","FS_ignorePermissions","FS_filesystems","FS_syncFSRequests","FS_readFiles","FS_lookupPath","FS_getPath","FS_hashName","FS_hashAddNode","FS_hashRemoveNode","FS_lookupNode","FS_createNode","FS_destroyNode","FS_isRoot","FS_isMountpoint","FS_isFile","FS_isDir","FS_isLink","FS_isChrdev","FS_isBlkdev","FS_isFIFO","FS_isSocket","FS_flagsToPermissionString","FS_nodePermissions","FS_mayLookup","FS_mayCreate","FS_mayDelete","FS_mayOpen","FS_checkOpExists","FS_nextfd","FS_getStreamChecked","FS_getStream","FS_createStream","FS_closeStream","FS_dupStream","FS_doSetAttr","FS_chrdev_stream_ops","FS_major","FS_minor","FS_makedev","FS_registerDevice","FS_getDevice","FS_getMounts","FS_syncfs","FS_mount","FS_unmount","FS_lookup","FS_mknod","FS_statfs","FS_statfsStream","FS_statfsNode","FS_create","FS_mkdir","FS_mkdev","FS_symlink","FS_rename","FS_rmdir","FS_readdir","FS_readlink","FS_stat","FS_fstat","FS_lstat","FS_doChmod","FS_chmod","FS_lchmod","FS_fchmod","FS_doChown","FS_chown","FS_lchown","FS_fchown","FS_doTruncate","FS_truncate","FS_ftruncate","FS_utime","FS_open","FS_close","FS_isClosed","FS_llseek","FS_read","FS_write","FS_mmap","FS_msync","FS_ioctl","FS_writeFile","FS_cwd","FS_chdir","FS_createDefaultDirectories","FS_createDefaultDevices","FS_createSpecialDirectories","FS_createStandardStreams","FS_staticInit","FS_init","FS_quit","FS_findObject","FS_analyzePath","FS_createFile","FS_forceLoadFile","FS_absolutePath","FS_createFolder","FS_createLink","FS_joinPath","FS_mmapAlloc","FS_standardizePath","TTY","PIPEFS","SOCKFS","tempFixedLengthArray","miniTempWebGLFloatBuffers","miniTempWebGLIntBuffers","GL","AL","GLUT","EGL","GLEW","IDBStore","SDL","SDL_gfx","allocateUTF8","allocateUTF8OnStack","print","printErr","jstoi_s","InternalError","BindingError","throwInternalError","throwBindingError","registeredTypes","awaitingDependencies","typeDependencies","tupleRegistrations","structRegistrations","sharedRegisterType","whenDependentTypesAreResolved","getTypeName","getFunctionName","heap32VectorToArray","requireRegisteredType","usesDestructorStack","checkArgCount","getRequiredArgCount","createJsInvoker","UnboundTypeError","GenericWireTypeSize","EmValType","EmValOptionalType","throwUnboundTypeError","ensureOverloadTable","exposePublicSymbol","replacePublicSymbol","createNamedFunction","embindRepr","registeredInstances","getBasestPointer","getInheritedInstance","registeredPointers","registerType","integerReadValueFromPointer","enumReadValueFromPointer","floatReadValueFromPointer","assertIntegerRange","readPointer","runDestructors","craftInvokerFunction","embind__requireFunction","genericPointerToWireType","constNoSmartPtrRawPointerToWireType","nonConstNoSmartPtrRawPointerToWireType","init_RegisteredPointer","RegisteredPointer","RegisteredPointer_fromWireType","runDestructor","releaseClassHandle","finalizationRegistry","detachFinalizer_deps","detachFinalizer","attachFinalizer","makeClassHandle","init_ClassHandle","ClassHandle","throwInstanceAlreadyDeleted","deletionQueue","flushPendingDeletes","delayFunction","RegisteredClass","shallowCopyInternalPointer","downcastPointer","upcastPointer","validateThis","char_0","char_9","makeLegalFunctionName","emval_freelist","emval_handles","emval_symbols","getStringOrSymbol","Emval","emval_get_global","emval_returnValue","emval_lookupTypes","emval_methodCallers","emval_addMethodCaller"];mm.forEach(de),t.incrementExceptionRefcount=hm,t.decrementExceptionRefcount=dm,t.getExceptionMessage=qu;function _m(){ne("fetchSettings")}var Yu={695928:()=>{typeof t<"u"&&"mjDISABLESTRING mjENABLESTRING mjFRAMESTRING mjLABELSTRING mjRNDSTRING mjTIMERSTRING mjVISSTRING".split(" ").forEach(function(a){Object.defineProperty(t,a,{get:function(){return t["get_"+a]()},set:function(l){},enumerable:!0,configurable:!0})})}},Ku=B("___getTypeName"),Yo=B("_malloc"),Ko=B("_fflush"),vi=B("_free"),$o=B("_emscripten_stack_get_end"),$u=B("_strerror"),Ae=B("_setThrew"),Zu=B("__emscripten_tempret_set"),Ju=B("_emscripten_stack_init"),Qu=B("__emscripten_stack_restore"),eh=B("__emscripten_stack_alloc"),th=B("_emscripten_stack_get_current"),Zo=B("___cxa_decrement_exception_refcount"),Ra=B("___cxa_increment_exception_refcount"),nh=B("___get_exception_message"),ih=B("___cxa_can_catch"),rh=B("___cxa_get_exception_ptr");function gm(a){Ku=Je("__getTypeName",1),Yo=Je("malloc",1),Ko=Je("fflush",1),vi=Je("free",1),$o=a.emscripten_stack_get_end,a.emscripten_stack_get_base,$u=Je("strerror",1),Ae=Je("setThrew",2),Zu=Je("_emscripten_tempret_set",1),Ju=a.emscripten_stack_init,a.emscripten_stack_get_free,Qu=a._emscripten_stack_restore,eh=a._emscripten_stack_alloc,th=a.emscripten_stack_get_current,Zo=Je("__cxa_decrement_exception_refcount",1),Ra=Je("__cxa_increment_exception_refcount",1),nh=Je("__get_exception_message",3),ih=Je("__cxa_can_catch",3),rh=Je("__cxa_get_exception_ptr",1)}var sh={__assert_fail:gt,__cxa_begin_catch:St,__cxa_current_primary_exception:je,__cxa_end_catch:Gt,__cxa_find_matching_catch_2:Es,__cxa_find_matching_catch_3:mr,__cxa_rethrow:_r,__cxa_rethrow_primary_exception:En,__cxa_throw:Ki,__cxa_uncaught_exceptions:gr,__resumeException:kr,__syscall_dup3:Dt,__syscall_fcntl64:Vt,__syscall_fstat64:mn,__syscall_ioctl:st,__syscall_lstat64:bn,__syscall_newfstatat:kt,__syscall_openat:Ni,__syscall_stat64:_n,_abort_js:zr,_embind_register_bigint:m0,_embind_register_bool:_0,_embind_register_class:D0,_embind_register_class_class_function:O0,_embind_register_class_constructor:k0,_embind_register_class_function:B0,_embind_register_class_property:z0,_embind_register_constant:H0,_embind_register_emval:Fu,_embind_register_enum:V0,_embind_register_enum_value:W0,_embind_register_float:j0,_embind_register_function:q0,_embind_register_integer:Y0,_embind_register_memory_view:K0,_embind_register_optional:Z0,_embind_register_std_string:J0,_embind_register_std_wstring:sp,_embind_register_user_type:ap,_embind_register_void:op,_emscripten_throw_longjmp:lp,_emval_as:cp,_emval_as_int64:up,_emval_call:hp,_emval_call_method:fp,_emval_decref:Xo,_emval_get_global:pp,_emval_get_method_caller:gp,_emval_get_property:vp,_emval_incref:yp,_emval_is_number:bp,_emval_is_string:xp,_emval_new_array:Sp,_emval_new_cstring:Mp,_emval_run_destructors:Ep,_emval_take_value:wp,_emval_throw:Tp,_localtime_js:Ip,_mktime_js:Dp,_tzset_js:Np,clock_time_get:Up,emscripten_asm_const_int:Bp,emscripten_date_now:Gu,emscripten_get_heap_max:zp,emscripten_get_now:Hu,emscripten_resize_heap:Vp,environ_get:Xp,environ_sizes_get:jp,exit:Kp,fd_close:$p,fd_read:Jp,fd_seek:Qp,fd_write:tm,invoke_ddd:Z_,invoke_dddi:l_,invoke_dddidi:c_,invoke_ddidi:o_,invoke_di:u_,invoke_didd:z_,invoke_dii:Jm,invoke_diii:Im,invoke_diiii:a_,invoke_diiiidd:r_,invoke_diiiidi:Fm,invoke_diiiii:Tm,invoke_diiiiii:Hm,invoke_diiiiiii:h_,invoke_diiiiiiiii:Bm,invoke_diiiiiiiiiiii:zm,invoke_fiii:sg,invoke_i:Am,invoke_id:E_,invoke_ii:bm,invoke_iid:x_,invoke_iidiii:Km,invoke_iidiiid:qm,invoke_iidiiiiidi:$m,invoke_iii:vm,invoke_iiid:Zm,invoke_iiididdddddd:Ym,invoke_iiidiiiiiiii:jm,invoke_iiii:Mm,invoke_iiiidddiiiii:f_,invoke_iiiii:Lm,invoke_iiiiid:O_,invoke_iiiiii:C_,invoke_iiiiiii:M_,invoke_iiiiiiii:b_,invoke_iiiiiiiidd:k_,invoke_iiiiiiiii:i_,invoke_iiiiiiiiid:$_,invoke_iiiiiiiiii:A_,invoke_iiiiiiiiiidddiiiiiiiii:Xm,invoke_iiiiiiiiiii:w_,invoke_iiiiiiiiiiii:ag,invoke_iiiiiiiiiiiii:rg,invoke_iiiiiiiiiiiiii:V_,invoke_iiij:R_,invoke_iiji:T_,invoke_j:ng,invoke_ji:Y_,invoke_jiiii:P_,invoke_jij:W_,invoke_v:Sm,invoke_vi:xm,invoke_vid:S_,invoke_viddd:I_,invoke_vidddd:D_,invoke_vidi:s_,invoke_vidiii:Vm,invoke_vif:eg,invoke_vii:wm,invoke_viid:t_,invoke_viiddidi:U_,invoke_viiddii:d_,invoke_viidi:e_,invoke_viidii:Nm,invoke_viidiii:v_,invoke_viidiiid:__,invoke_viidiiiii:Wm,invoke_viidiiiiidi:y_,invoke_viidiiiiiiii:Gm,invoke_viii:ym,invoke_viiid:Om,invoke_viiidd:N_,invoke_viiidi:Qm,invoke_viiididdddddd:g_,invoke_viiidiiiiiiii:m_,invoke_viiii:Cm,invoke_viiiiddd:F_,invoke_viiiidi:J_,invoke_viiiifi:Q_,invoke_viiiii:Em,invoke_viiiiid:Um,invoke_viiiiii:Rm,invoke_viiiiiii:Dm,invoke_viiiiiiii:n_,invoke_viiiiiiiii:B_,invoke_viiiiiiiiii:H_,invoke_viiiiiiiiiidddiiiiiiiii:p_,invoke_viiiiiiiiiiid:km,invoke_viiiiiiiiiiii:K_,invoke_viiiiiiiiiiiii:X_,invoke_viiiiiiiiiiiiii:j_,invoke_viiiiiiiiiiiiiii:og,invoke_viiiiiiiiiiiiiiiiii:q_,invoke_viiij:Pm,invoke_viij:tg,invoke_viijii:ig,invoke_vij:G_,invoke_vijjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjj:L_,llvm_eh_typeid_for:nm},Er=await se();function vm(a,l,u){var p=G();try{return Pe(a)(l,u)}catch(y){if(X(p),!(y instanceof N))throw y;Ae(1,0)}}function ym(a,l,u,p){var y=G();try{Pe(a)(l,u,p)}catch(E){if(X(y),!(E instanceof N))throw E;Ae(1,0)}}function bm(a,l){var u=G();try{return Pe(a)(l)}catch(p){if(X(u),!(p instanceof N))throw p;Ae(1,0)}}function xm(a,l){var u=G();try{Pe(a)(l)}catch(p){if(X(u),!(p instanceof N))throw p;Ae(1,0)}}function Sm(a){var l=G();try{Pe(a)()}catch(u){if(X(l),!(u instanceof N))throw u;Ae(1,0)}}function Mm(a,l,u,p){var y=G();try{return Pe(a)(l,u,p)}catch(E){if(X(y),!(E instanceof N))throw E;Ae(1,0)}}function Em(a,l,u,p,y,E){var R=G();try{Pe(a)(l,u,p,y,E)}catch(L){if(X(R),!(L instanceof N))throw L;Ae(1,0)}}function wm(a,l,u){var p=G();try{Pe(a)(l,u)}catch(y){if(X(p),!(y instanceof N))throw y;Ae(1,0)}}function Tm(a,l,u,p,y,E){var R=G();try{return Pe(a)(l,u,p,y,E)}catch(L){if(X(R),!(L instanceof N))throw L;Ae(1,0)}}function Am(a){var l=G();try{return Pe(a)()}catch(u){if(X(l),!(u instanceof N))throw u;Ae(1,0)}}function Rm(a,l,u,p,y,E,R){var L=G();try{Pe(a)(l,u,p,y,E,R)}catch(k){if(X(L),!(k instanceof N))throw k;Ae(1,0)}}function Cm(a,l,u,p,y){var E=G();try{Pe(a)(l,u,p,y)}catch(R){if(X(E),!(R instanceof N))throw R;Ae(1,0)}}function Pm(a,l,u,p,y){var E=G();try{Pe(a)(l,u,p,y)}catch(R){if(X(E),!(R instanceof N))throw R;Ae(1,0)}}function Lm(a,l,u,p,y){var E=G();try{return Pe(a)(l,u,p,y)}catch(R){if(X(E),!(R instanceof N))throw R;Ae(1,0)}}function Im(a,l,u,p){var y=G();try{return Pe(a)(l,u,p)}catch(E){if(X(y),!(E instanceof N))throw E;Ae(1,0)}}function Dm(a,l,u,p,y,E,R,L){var k=G();try{Pe(a)(l,u,p,y,E,R,L)}catch($){if(X(k),!($ instanceof N))throw $;Ae(1,0)}}function Nm(a,l,u,p,y,E){var R=G();try{Pe(a)(l,u,p,y,E)}catch(L){if(X(R),!(L instanceof N))throw L;Ae(1,0)}}function Fm(a,l,u,p,y,E,R){var L=G();try{return Pe(a)(l,u,p,y,E,R)}catch(k){if(X(L),!(k instanceof N))throw k;Ae(1,0)}}function Um(a,l,u,p,y,E,R){var L=G();try{Pe(a)(l,u,p,y,E,R)}catch(k){if(X(L),!(k instanceof N))throw k;Ae(1,0)}}function Om(a,l,u,p,y){var E=G();try{Pe(a)(l,u,p,y)}catch(R){if(X(E),!(R instanceof N))throw R;Ae(1,0)}}function km(a,l,u,p,y,E,R,L,k,$,ae,he,be){var ge=G();try{Pe(a)(l,u,p,y,E,R,L,k,$,ae,he,be)}catch(we){if(X(ge),!(we instanceof N))throw we;Ae(1,0)}}function Bm(a,l,u,p,y,E,R,L,k,$){var ae=G();try{return Pe(a)(l,u,p,y,E,R,L,k,$)}catch(he){if(X(ae),!(he instanceof N))throw he;Ae(1,0)}}function zm(a,l,u,p,y,E,R,L,k,$,ae,he,be){var ge=G();try{return Pe(a)(l,u,p,y,E,R,L,k,$,ae,he,be)}catch(we){if(X(ge),!(we instanceof N))throw we;Ae(1,0)}}function Hm(a,l,u,p,y,E,R){var L=G();try{return Pe(a)(l,u,p,y,E,R)}catch(k){if(X(L),!(k instanceof N))throw k;Ae(1,0)}}function Gm(a,l,u,p,y,E,R,L,k,$,ae,he){var be=G();try{Pe(a)(l,u,p,y,E,R,L,k,$,ae,he)}catch(ge){if(X(be),!(ge instanceof N))throw ge;Ae(1,0)}}function Vm(a,l,u,p,y,E){var R=G();try{Pe(a)(l,u,p,y,E)}catch(L){if(X(R),!(L instanceof N))throw L;Ae(1,0)}}function Wm(a,l,u,p,y,E,R,L,k){var $=G();try{Pe(a)(l,u,p,y,E,R,L,k)}catch(ae){if(X($),!(ae instanceof N))throw ae;Ae(1,0)}}function Xm(a,l,u,p,y,E,R,L,k,$,ae,he,be,ge,we,dt,Pt,Rt,$t,Bt,wn,cn){var Pn=G();try{return Pe(a)(l,u,p,y,E,R,L,k,$,ae,he,be,ge,we,dt,Pt,Rt,$t,Bt,wn,cn)}catch(Yt){if(X(Pn),!(Yt instanceof N))throw Yt;Ae(1,0)}}function jm(a,l,u,p,y,E,R,L,k,$,ae,he){var be=G();try{return Pe(a)(l,u,p,y,E,R,L,k,$,ae,he)}catch(ge){if(X(be),!(ge instanceof N))throw ge;Ae(1,0)}}function qm(a,l,u,p,y,E,R){var L=G();try{return Pe(a)(l,u,p,y,E,R)}catch(k){if(X(L),!(k instanceof N))throw k;Ae(1,0)}}function Ym(a,l,u,p,y,E,R,L,k,$,ae,he){var be=G();try{return Pe(a)(l,u,p,y,E,R,L,k,$,ae,he)}catch(ge){if(X(be),!(ge instanceof N))throw ge;Ae(1,0)}}function Km(a,l,u,p,y,E){var R=G();try{return Pe(a)(l,u,p,y,E)}catch(L){if(X(R),!(L instanceof N))throw L;Ae(1,0)}}function $m(a,l,u,p,y,E,R,L,k,$){var ae=G();try{return Pe(a)(l,u,p,y,E,R,L,k,$)}catch(he){if(X(ae),!(he instanceof N))throw he;Ae(1,0)}}function Zm(a,l,u,p){var y=G();try{return Pe(a)(l,u,p)}catch(E){if(X(y),!(E instanceof N))throw E;Ae(1,0)}}function Jm(a,l,u){var p=G();try{return Pe(a)(l,u)}catch(y){if(X(p),!(y instanceof N))throw y;Ae(1,0)}}function Qm(a,l,u,p,y,E){var R=G();try{Pe(a)(l,u,p,y,E)}catch(L){if(X(R),!(L instanceof N))throw L;Ae(1,0)}}function e_(a,l,u,p,y){var E=G();try{Pe(a)(l,u,p,y)}catch(R){if(X(E),!(R instanceof N))throw R;Ae(1,0)}}function t_(a,l,u,p){var y=G();try{Pe(a)(l,u,p)}catch(E){if(X(y),!(E instanceof N))throw E;Ae(1,0)}}function n_(a,l,u,p,y,E,R,L,k){var $=G();try{Pe(a)(l,u,p,y,E,R,L,k)}catch(ae){if(X($),!(ae instanceof N))throw ae;Ae(1,0)}}function i_(a,l,u,p,y,E,R,L,k){var $=G();try{return Pe(a)(l,u,p,y,E,R,L,k)}catch(ae){if(X($),!(ae instanceof N))throw ae;Ae(1,0)}}function r_(a,l,u,p,y,E,R){var L=G();try{return Pe(a)(l,u,p,y,E,R)}catch(k){if(X(L),!(k instanceof N))throw k;Ae(1,0)}}function s_(a,l,u,p){var y=G();try{Pe(a)(l,u,p)}catch(E){if(X(y),!(E instanceof N))throw E;Ae(1,0)}}function a_(a,l,u,p,y){var E=G();try{return Pe(a)(l,u,p,y)}catch(R){if(X(E),!(R instanceof N))throw R;Ae(1,0)}}function o_(a,l,u,p,y){var E=G();try{return Pe(a)(l,u,p,y)}catch(R){if(X(E),!(R instanceof N))throw R;Ae(1,0)}}function l_(a,l,u,p){var y=G();try{return Pe(a)(l,u,p)}catch(E){if(X(y),!(E instanceof N))throw E;Ae(1,0)}}function c_(a,l,u,p,y,E){var R=G();try{return Pe(a)(l,u,p,y,E)}catch(L){if(X(R),!(L instanceof N))throw L;Ae(1,0)}}function u_(a,l){var u=G();try{return Pe(a)(l)}catch(p){if(X(u),!(p instanceof N))throw p;Ae(1,0)}}function h_(a,l,u,p,y,E,R,L){var k=G();try{return Pe(a)(l,u,p,y,E,R,L)}catch($){if(X(k),!($ instanceof N))throw $;Ae(1,0)}}function d_(a,l,u,p,y,E,R){var L=G();try{Pe(a)(l,u,p,y,E,R)}catch(k){if(X(L),!(k instanceof N))throw k;Ae(1,0)}}function f_(a,l,u,p,y,E,R,L,k,$,ae,he){var be=G();try{return Pe(a)(l,u,p,y,E,R,L,k,$,ae,he)}catch(ge){if(X(be),!(ge instanceof N))throw ge;Ae(1,0)}}function p_(a,l,u,p,y,E,R,L,k,$,ae,he,be,ge,we,dt,Pt,Rt,$t,Bt,wn,cn,Pn){var Yt=G();try{Pe(a)(l,u,p,y,E,R,L,k,$,ae,he,be,ge,we,dt,Pt,Rt,$t,Bt,wn,cn,Pn)}catch(wr){if(X(Yt),!(wr instanceof N))throw wr;Ae(1,0)}}function m_(a,l,u,p,y,E,R,L,k,$,ae,he,be){var ge=G();try{Pe(a)(l,u,p,y,E,R,L,k,$,ae,he,be)}catch(we){if(X(ge),!(we instanceof N))throw we;Ae(1,0)}}function __(a,l,u,p,y,E,R,L){var k=G();try{Pe(a)(l,u,p,y,E,R,L)}catch($){if(X(k),!($ instanceof N))throw $;Ae(1,0)}}function g_(a,l,u,p,y,E,R,L,k,$,ae,he,be){var ge=G();try{Pe(a)(l,u,p,y,E,R,L,k,$,ae,he,be)}catch(we){if(X(ge),!(we instanceof N))throw we;Ae(1,0)}}function v_(a,l,u,p,y,E,R){var L=G();try{Pe(a)(l,u,p,y,E,R)}catch(k){if(X(L),!(k instanceof N))throw k;Ae(1,0)}}function y_(a,l,u,p,y,E,R,L,k,$,ae){var he=G();try{Pe(a)(l,u,p,y,E,R,L,k,$,ae)}catch(be){if(X(he),!(be instanceof N))throw be;Ae(1,0)}}function b_(a,l,u,p,y,E,R,L){var k=G();try{return Pe(a)(l,u,p,y,E,R,L)}catch($){if(X(k),!($ instanceof N))throw $;Ae(1,0)}}function x_(a,l,u){var p=G();try{return Pe(a)(l,u)}catch(y){if(X(p),!(y instanceof N))throw y;Ae(1,0)}}function S_(a,l,u){var p=G();try{Pe(a)(l,u)}catch(y){if(X(p),!(y instanceof N))throw y;Ae(1,0)}}function M_(a,l,u,p,y,E,R){var L=G();try{return Pe(a)(l,u,p,y,E,R)}catch(k){if(X(L),!(k instanceof N))throw k;Ae(1,0)}}function E_(a,l){var u=G();try{return Pe(a)(l)}catch(p){if(X(u),!(p instanceof N))throw p;Ae(1,0)}}function w_(a,l,u,p,y,E,R,L,k,$,ae){var he=G();try{return Pe(a)(l,u,p,y,E,R,L,k,$,ae)}catch(be){if(X(he),!(be instanceof N))throw be;Ae(1,0)}}function T_(a,l,u,p){var y=G();try{return Pe(a)(l,u,p)}catch(E){if(X(y),!(E instanceof N))throw E;Ae(1,0)}}function A_(a,l,u,p,y,E,R,L,k,$){var ae=G();try{return Pe(a)(l,u,p,y,E,R,L,k,$)}catch(he){if(X(ae),!(he instanceof N))throw he;Ae(1,0)}}function R_(a,l,u,p){var y=G();try{return Pe(a)(l,u,p)}catch(E){if(X(y),!(E instanceof N))throw E;Ae(1,0)}}function C_(a,l,u,p,y,E){var R=G();try{return Pe(a)(l,u,p,y,E)}catch(L){if(X(R),!(L instanceof N))throw L;Ae(1,0)}}function P_(a,l,u,p,y){var E=G();try{return Pe(a)(l,u,p,y)}catch(R){if(X(E),!(R instanceof N))throw R;return Ae(1,0),0n}}function L_(a,l,u,p,y,E,R,L,k,$,ae,he,be,ge,we,dt,Pt,Rt,$t,Bt,wn,cn,Pn,Yt,wr,hg,dg,fg,pg,mg,_g,gg,vg,yg,bg,xg,Sg,Mg,Eg,wg,Tg,Ag,Rg,Cg,Pg,Lg,Ig,Dg,Ng,Fg,Ug,Og,kg,Bg,zg,Hg,Gg,Vg,Wg,Xg,jg,qg,Yg,Kg,$g,Zg,Jg,Qg,ev,tv,nv,iv,rv,sv,av,ov,lv,cv,uv,hv,dv,fv,pv,mv,_v,gv){var vv=G();try{Pe(a)(l,u,p,y,E,R,L,k,$,ae,he,be,ge,we,dt,Pt,Rt,$t,Bt,wn,cn,Pn,Yt,wr,hg,dg,fg,pg,mg,_g,gg,vg,yg,bg,xg,Sg,Mg,Eg,wg,Tg,Ag,Rg,Cg,Pg,Lg,Ig,Dg,Ng,Fg,Ug,Og,kg,Bg,zg,Hg,Gg,Vg,Wg,Xg,jg,qg,Yg,Kg,$g,Zg,Jg,Qg,ev,tv,nv,iv,rv,sv,av,ov,lv,cv,uv,hv,dv,fv,pv,mv,_v,gv)}catch(oh){if(X(vv),!(oh instanceof N))throw oh;Ae(1,0)}}function I_(a,l,u,p,y){var E=G();try{Pe(a)(l,u,p,y)}catch(R){if(X(E),!(R instanceof N))throw R;Ae(1,0)}}function D_(a,l,u,p,y,E){var R=G();try{Pe(a)(l,u,p,y,E)}catch(L){if(X(R),!(L instanceof N))throw L;Ae(1,0)}}function N_(a,l,u,p,y,E){var R=G();try{Pe(a)(l,u,p,y,E)}catch(L){if(X(R),!(L instanceof N))throw L;Ae(1,0)}}function F_(a,l,u,p,y,E,R,L){var k=G();try{Pe(a)(l,u,p,y,E,R,L)}catch($){if(X(k),!($ instanceof N))throw $;Ae(1,0)}}function U_(a,l,u,p,y,E,R,L){var k=G();try{Pe(a)(l,u,p,y,E,R,L)}catch($){if(X(k),!($ instanceof N))throw $;Ae(1,0)}}function O_(a,l,u,p,y,E){var R=G();try{return Pe(a)(l,u,p,y,E)}catch(L){if(X(R),!(L instanceof N))throw L;Ae(1,0)}}function k_(a,l,u,p,y,E,R,L,k,$){var ae=G();try{return Pe(a)(l,u,p,y,E,R,L,k,$)}catch(he){if(X(ae),!(he instanceof N))throw he;Ae(1,0)}}function B_(a,l,u,p,y,E,R,L,k,$){var ae=G();try{Pe(a)(l,u,p,y,E,R,L,k,$)}catch(he){if(X(ae),!(he instanceof N))throw he;Ae(1,0)}}function z_(a,l,u,p){var y=G();try{return Pe(a)(l,u,p)}catch(E){if(X(y),!(E instanceof N))throw E;Ae(1,0)}}function H_(a,l,u,p,y,E,R,L,k,$,ae){var he=G();try{Pe(a)(l,u,p,y,E,R,L,k,$,ae)}catch(be){if(X(he),!(be instanceof N))throw be;Ae(1,0)}}function G_(a,l,u){var p=G();try{Pe(a)(l,u)}catch(y){if(X(p),!(y instanceof N))throw y;Ae(1,0)}}function V_(a,l,u,p,y,E,R,L,k,$,ae,he,be,ge){var we=G();try{return Pe(a)(l,u,p,y,E,R,L,k,$,ae,he,be,ge)}catch(dt){if(X(we),!(dt instanceof N))throw dt;Ae(1,0)}}function W_(a,l,u){var p=G();try{return Pe(a)(l,u)}catch(y){if(X(p),!(y instanceof N))throw y;return Ae(1,0),0n}}function X_(a,l,u,p,y,E,R,L,k,$,ae,he,be,ge){var we=G();try{Pe(a)(l,u,p,y,E,R,L,k,$,ae,he,be,ge)}catch(dt){if(X(we),!(dt instanceof N))throw dt;Ae(1,0)}}function j_(a,l,u,p,y,E,R,L,k,$,ae,he,be,ge,we){var dt=G();try{Pe(a)(l,u,p,y,E,R,L,k,$,ae,he,be,ge,we)}catch(Pt){if(X(dt),!(Pt instanceof N))throw Pt;Ae(1,0)}}function q_(a,l,u,p,y,E,R,L,k,$,ae,he,be,ge,we,dt,Pt,Rt,$t){var Bt=G();try{Pe(a)(l,u,p,y,E,R,L,k,$,ae,he,be,ge,we,dt,Pt,Rt,$t)}catch(wn){if(X(Bt),!(wn instanceof N))throw wn;Ae(1,0)}}function Y_(a,l){var u=G();try{return Pe(a)(l)}catch(p){if(X(u),!(p instanceof N))throw p;return Ae(1,0),0n}}function K_(a,l,u,p,y,E,R,L,k,$,ae,he,be){var ge=G();try{Pe(a)(l,u,p,y,E,R,L,k,$,ae,he,be)}catch(we){if(X(ge),!(we instanceof N))throw we;Ae(1,0)}}function $_(a,l,u,p,y,E,R,L,k,$){var ae=G();try{return Pe(a)(l,u,p,y,E,R,L,k,$)}catch(he){if(X(ae),!(he instanceof N))throw he;Ae(1,0)}}function Z_(a,l,u){var p=G();try{return Pe(a)(l,u)}catch(y){if(X(p),!(y instanceof N))throw y;Ae(1,0)}}function J_(a,l,u,p,y,E,R){var L=G();try{Pe(a)(l,u,p,y,E,R)}catch(k){if(X(L),!(k instanceof N))throw k;Ae(1,0)}}function Q_(a,l,u,p,y,E,R){var L=G();try{Pe(a)(l,u,p,y,E,R)}catch(k){if(X(L),!(k instanceof N))throw k;Ae(1,0)}}function eg(a,l,u){var p=G();try{Pe(a)(l,u)}catch(y){if(X(p),!(y instanceof N))throw y;Ae(1,0)}}function tg(a,l,u,p){var y=G();try{Pe(a)(l,u,p)}catch(E){if(X(y),!(E instanceof N))throw E;Ae(1,0)}}function ng(a){var l=G();try{return Pe(a)()}catch(u){if(X(l),!(u instanceof N))throw u;return Ae(1,0),0n}}function ig(a,l,u,p,y,E){var R=G();try{Pe(a)(l,u,p,y,E)}catch(L){if(X(R),!(L instanceof N))throw L;Ae(1,0)}}function rg(a,l,u,p,y,E,R,L,k,$,ae,he,be){var ge=G();try{return Pe(a)(l,u,p,y,E,R,L,k,$,ae,he,be)}catch(we){if(X(ge),!(we instanceof N))throw we;Ae(1,0)}}function sg(a,l,u,p){var y=G();try{return Pe(a)(l,u,p)}catch(E){if(X(y),!(E instanceof N))throw E;Ae(1,0)}}function ag(a,l,u,p,y,E,R,L,k,$,ae,he){var be=G();try{return Pe(a)(l,u,p,y,E,R,L,k,$,ae,he)}catch(ge){if(X(be),!(ge instanceof N))throw ge;Ae(1,0)}}function og(a,l,u,p,y,E,R,L,k,$,ae,he,be,ge,we,dt){var Pt=G();try{Pe(a)(l,u,p,y,E,R,L,k,$,ae,he,be,ge,we,dt)}catch(Rt){if(X(Pt),!(Rt instanceof N))throw Rt;Ae(1,0)}}var ah;function lg(){Ju(),C()}function Jo(){if(Ee>0){ut=Jo;return}if(lg(),Ke(),Ee>0){ut=Jo;return}function a(){A(!ah),ah=!0,t.calledRun=!0,!U&&($e(),ve?.(t),t.onRuntimeInitialized?.(),ie("onRuntimeInitialized"),A(!t._main,'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'),Re())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),a()},1)):a(),H()}function cg(){var a=I,l=F,u=!1;I=F=p=>{u=!0};try{Ko(0),["stdout","stderr"].forEach(p=>{var y=T.analyzePath("/dev/"+p);if(y){var E=y.object,R=E.rdev,L=Z.ttys[R];L?.output?.length&&(u=!0)}})}catch{}I=a,F=l,u&&Ie("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.")}function ug(){if(t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();ie("preInit")}ug(),Jo(),me?e=t:e=new Promise((a,l)=>{ve=a,Ye=l});for(const a of Object.keys(t))a in i||Object.defineProperty(i,a,{configurable:!0,get(){at(`Access to module property ('${a}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`)}});return e});const f1=""+new URL("mujoco-1-BvC7ZGEk.bin",import.meta.url).href,p1=""+new URL("mujoco-2-DDWJn1L0.bin",import.meta.url).href,m1=""+new URL("mujoco-3-H_DjRLH8.bin",import.meta.url).href,_1=`<?xml version='1.0' encoding='utf-8'?>\r
<mujoco model="Bristol Bay red king crab sorting module">\r
  <compiler angle="radian" autolimits="true" balanceinertia="true" />\r
  <option timestep="0.005" integrator="implicitfast" gravity="0 0 -9.81" />\r
  <statistic center="0 0 0.67" extent="1.5" />\r
  <visual>\r
    <global azimuth="125" elevation="-18" offwidth="2592" offheight="1944" />\r
    <map znear="0.002" zfar="16" shadowscale="0.75" />\r
    <quality shadowsize="2048" />\r
  </visual>\r
  <default>\r
    <geom group="0" contype="0" conaffinity="0" friction="0.65 0.015 0.001" />\r
    <default class="support">\r
      <geom contype="1" conaffinity="2" margin="0.0001" />\r
    </default>\r
    <default class="crab_contact">\r
      <geom group="4" contype="2" conaffinity="1" rgba="0 0 0 0" margin="0.0001" />\r
    </default>\r
  <default class="so101">\r
      <joint damping="1" frictionloss="0.1" armature="0.005" />\r
      <position kp="50" />\r
      <default class="visual">\r
        <geom type="mesh" contype="0" conaffinity="0" group="2" />\r
      </default>\r
      <default class="collision">\r
        <geom group="3" condim="3" />\r
      </default>\r
      <default class="collision_gripper">\r
        <geom group="3" condim="6" friction="1 5e-3 5e-4" solref="0.01 1" priority="1" rgba="1.0 0 0 1.0" mass="0" />\r
      </default>\r
      <default class="collision_gripper_mesh">\r
        <geom group="4" condim="6" friction="1 5e-3 5e-4" solref="0.01 1" priority="1" rgba="1.0 0 0 1.0" mass="0" />\r
      </default>\r
    </default>\r
\r
    <default class="sts3215">\r
      <geom contype="0" conaffinity="0" />\r
      <joint damping="0.60" frictionloss="0.052" armature="0.028" />\r
\r
      <position kp="998.22" kv="2.731" forcerange="-2.94 2.94" />\r
    </default>\r
\r
    <default class="backlash">\r
\r
      <joint damping="0.01" frictionloss="0" armature="0.01" limited="true" range="-0.0087267 0.0087267" />\r
    </default>\r
  </default>\r
  <asset>\r
    <material name="steel" rgba="0.49 0.57 0.59 1" specular="0.36" shininess="0.35" />\r
    <material name="steel_bright" rgba="0.72 0.76 0.76 1" specular="0.36" shininess="0.35" />\r
    <material name="edge_steel" rgba="0.36 0.43 0.44 1" specular="0.36" shininess="0.35" />\r
    <material name="dark_metal" rgba="0.16 0.22 0.23 1" specular="0.2" shininess="0.16" />\r
    <material name="instrument" rgba="0.09 0.145 0.16 1" specular="0.2" shininess="0.16" />\r
    <material name="bearing" rgba="0.14 0.25 0.25 1" specular="0.2" shininess="0.16" />\r
    <material name="roller" rgba="0.42 0.48 0.46 1" specular="0.2" shininess="0.16" />\r
    <material name="clear_pu" rgba="0.27 0.72 0.68 0.2" specular="0.2" shininess="0.16" />\r
    <material name="belt_teal" rgba="0.13 0.31 0.29 1" specular="0.2" shininess="0.16" />\r
    <material name="teal" rgba="0.075 0.4 0.38 1" specular="0.2" shininess="0.16" />\r
    <material name="ochre" rgba="0.88 0.44 0.15 1" specular="0.2" shininess="0.16" />\r
    <material name="rubber" rgba="0.045 0.06 0.062 1" specular="0.2" shininess="0.16" />\r
    <material name="light_teal" rgba="0.32 0.83 0.7 1" specular="0.2" shininess="0.16" />\r
    <material name="diffuser" rgba="0.93 0.96 0.9 1" specular="0.2" shininess="0.16" />\r
    <material name="calibration" rgba="0.07 0.08 0.08 1" specular="0.2" shininess="0.16" />\r
    <material name="pocket" rgba="0.46 0.56 0.52 1" specular="0.2" shininess="0.16" />\r
    <material name="ship_deck" rgba="0.46 0.31 0.19 1" specular="0.12" shininess="0.05" />\r
    <material name="deck" rgba="0.65 0.67 0.63 1" specular="0.2" shininess="0.16" />\r
    <material name="deck_seam" rgba="0.18 0.11 0.06 1" specular="0.2" shininess="0.16" />\r
    <mesh name="Carapace_solid_shell" file="assets/Carapace_solid_shell.msh" />\r
    <texture name="tex_Carapace_solid_shell" type="2d" file="assets/Carapace_solid_shell.png" />\r
    <material name="mat_Carapace_solid_shell" texture="tex_Carapace_solid_shell" specular="0.27" shininess="0.24" />\r
    <mesh name="Carapace_spines_and_tubercles" file="assets/Carapace_spines_and_tubercles.msh" />\r
    <texture name="tex_Carapace_spines_and_tubercles" type="2d" file="assets/Carapace_spines_and_tubercles.png" />\r
    <material name="mat_Carapace_spines_and_tubercles" texture="tex_Carapace_spines_and_tubercles" specular="0.27" shininess="0.24" />\r
    <mesh name="Ventral_plates_and_tucked_P5" file="assets/Ventral_plates_and_tucked_P5.msh" />\r
    <texture name="tex_Ventral_plates_and_tucked_P5" type="2d" file="assets/Ventral_plates_and_tucked_P5.png" />\r
    <material name="mat_Ventral_plates_and_tucked_P5" texture="tex_Ventral_plates_and_tucked_P5" specular="0.27" shininess="0.24" />\r
    <mesh name="Rostrum_mouthparts_and_antennae" file="assets/Rostrum_mouthparts_and_antennae.msh" />\r
    <texture name="tex_Rostrum_mouthparts_and_antennae" type="2d" file="assets/Rostrum_mouthparts_and_antennae.png" />\r
    <material name="mat_Rostrum_mouthparts_and_antennae" texture="tex_Rostrum_mouthparts_and_antennae" specular="0.27" shininess="0.24" />\r
    <mesh name="Corneas" file="assets/Corneas.msh" />\r
    <texture name="tex_Corneas" type="2d" file="assets/Corneas.png" />\r
    <material name="mat_Corneas" texture="tex_Corneas" specular="0.27" shininess="0.24" />\r
    <mesh name="L_cheliped_cutter" file="assets/L_cheliped_cutter.msh" />\r
    <texture name="tex_L_cheliped_cutter" type="2d" file="assets/L_cheliped_cutter.png" />\r
    <material name="mat_L_cheliped_cutter" texture="tex_L_cheliped_cutter" specular="0.27" shininess="0.24" />\r
    <mesh name="L_walking_leg_1" file="assets/L_walking_leg_1.msh" />\r
    <texture name="tex_L_walking_leg_1" type="2d" file="assets/L_walking_leg_1.png" />\r
    <material name="mat_L_walking_leg_1" texture="tex_L_walking_leg_1" specular="0.27" shininess="0.24" />\r
    <mesh name="L_walking_leg_2" file="assets/L_walking_leg_2.msh" />\r
    <texture name="tex_L_walking_leg_2" type="2d" file="assets/L_walking_leg_2.png" />\r
    <material name="mat_L_walking_leg_2" texture="tex_L_walking_leg_2" specular="0.27" shininess="0.24" />\r
    <mesh name="L_walking_leg_3" file="assets/L_walking_leg_3.msh" />\r
    <texture name="tex_L_walking_leg_3" type="2d" file="assets/L_walking_leg_3.png" />\r
    <material name="mat_L_walking_leg_3" texture="tex_L_walking_leg_3" specular="0.27" shininess="0.24" />\r
    <mesh name="R_cheliped_crusher" file="assets/R_cheliped_crusher.msh" />\r
    <texture name="tex_R_cheliped_crusher" type="2d" file="assets/R_cheliped_crusher.png" />\r
    <material name="mat_R_cheliped_crusher" texture="tex_R_cheliped_crusher" specular="0.27" shininess="0.24" />\r
    <mesh name="R_walking_leg_1" file="assets/R_walking_leg_1.msh" />\r
    <texture name="tex_R_walking_leg_1" type="2d" file="assets/R_walking_leg_1.png" />\r
    <material name="mat_R_walking_leg_1" texture="tex_R_walking_leg_1" specular="0.27" shininess="0.24" />\r
    <mesh name="R_walking_leg_2" file="assets/R_walking_leg_2.msh" />\r
    <texture name="tex_R_walking_leg_2" type="2d" file="assets/R_walking_leg_2.png" />\r
    <material name="mat_R_walking_leg_2" texture="tex_R_walking_leg_2" specular="0.27" shininess="0.24" />\r
    <mesh name="R_walking_leg_3" file="assets/R_walking_leg_3.msh" />\r
    <texture name="tex_R_walking_leg_3" type="2d" file="assets/R_walking_leg_3.png" />\r
    <material name="mat_R_walking_leg_3" texture="tex_R_walking_leg_3" specular="0.27" shininess="0.24" />\r
  <mesh file="assets/waveshare_mounting_plate_so101_v2.stl" />\r
    <mesh file="assets/sts3215_03a_v1.stl" />\r
    <mesh file="assets/motor_holder_so101_base_v1.stl" />\r
    <mesh file="assets/wrist_roll_follower_so101_v1.stl" />\r
    <mesh file="assets/moving_jaw_so101_v1.stl" />\r
    <mesh file="assets/base_motor_holder_so101_v1.stl" />\r
    <mesh file="assets/upper_arm_so101_v1.stl" />\r
    <mesh file="assets/wrist_roll_pitch_so101_v2.stl" />\r
    <mesh file="assets/under_arm_so101_v1.stl" />\r
    <mesh file="assets/rotation_pitch_so101_v1.stl" />\r
    <mesh file="assets/motor_holder_so101_wrist_v1.stl" />\r
    <mesh file="assets/sts3215_03a_no_horn_v1.stl" />\r
    <mesh file="assets/base_so101_v2.stl" />\r
    <mesh file="assets/moving_jaw_so101_gripper_v1.stl" />\r
    <mesh file="assets/wrist_roll_follower_so101_camera_mount.stl" />\r
\r
    <mesh maxhullvert="64" file="assets/wrist_roll_follower_so101_gripper_part0_v1.stl" />\r
    <mesh maxhullvert="64" file="assets/moving_jaw_so101_gripper_part0_v1.stl" />\r
    <mesh maxhullvert="64" file="assets/moving_jaw_so101_gripper_part1_v1.stl" />\r
    <material name="base_motor_holder_so101_v1_material" rgba="0.95 0.45 0.62 1" />\r
    <material name="base_so101_v2_material" rgba="0.95 0.45 0.62 1" />\r
    <material name="sts3215_03a_v1_material" rgba="0.1 0.1 0.1 1" />\r
    <material name="waveshare_mounting_plate_so101_v2_material" rgba="0.95 0.45 0.62 1" />\r
    <material name="motor_holder_so101_base_v1_material" rgba="0.95 0.45 0.62 1" />\r
    <material name="rotation_pitch_so101_v1_material" rgba="0.95 0.45 0.62 1" />\r
    <material name="upper_arm_so101_v1_material" rgba="0.95 0.45 0.62 1" />\r
    <material name="under_arm_so101_v1_material" rgba="0.95 0.45 0.62 1" />\r
    <material name="motor_holder_so101_wrist_v1_material" rgba="0.95 0.45 0.62 1" />\r
    <material name="sts3215_03a_no_horn_v1_material" rgba="0.1 0.1 0.1 1.0" />\r
    <material name="wrist_roll_pitch_so101_v2_material" rgba="0.95 0.45 0.62 1" />\r
    <material name="wrist_roll_follower_so101_v1_material" rgba="0.95 0.45 0.62 1" />\r
    <material name="moving_jaw_so101_v1_material" rgba="0.95 0.45 0.62 1" />\r
  </asset>\r
  <worldbody>\r
    <light name="studio_key" pos="-1 -1 2.9" dir="0.4 0.42 -1" directional="true" diffuse="0.8 0.78 0.73" ambient="0.33 0.34 0.34" />\r
    <light name="studio_fill" pos="1 0.8 1.7" dir="-0.5 -0.3 -1" directional="true" diffuse="0.42 0.48 0.48" castshadow="false" />\r
    <geom name="module_deck" type="box" pos="0.42 -0.4 -0.003" size="3.3 1.4 0.023" material="ship_deck" contype="0" conaffinity="0" />\r
    <geom name="deck_joint_0" type="box" pos="-2.60 -0.4 0.0202" size="0.0009 1.4 0.0002" material="deck_seam" />\r
    <geom name="deck_joint_1" type="box" pos="-2.20 -0.4 0.0202" size="0.0009 1.4 0.0002" material="deck_seam" />\r
    <geom name="deck_joint_2" type="box" pos="-1.80 -0.4 0.0202" size="0.0009 1.4 0.0002" material="deck_seam" />\r
    <geom name="deck_joint_3" type="box" pos="-1.40 -0.4 0.0202" size="0.0009 1.4 0.0002" material="deck_seam" />\r
    <geom name="deck_joint_4" type="box" pos="-1.00 -0.4 0.0202" size="0.0009 1.4 0.0002" material="deck_seam" />\r
    <geom name="deck_joint_5" type="box" pos="-0.60 -0.4 0.0202" size="0.0009 1.4 0.0002" material="deck_seam" />\r
    <geom name="deck_joint_6" type="box" pos="-0.20 -0.4 0.0202" size="0.0009 1.4 0.0002" material="deck_seam" />\r
    <geom name="deck_joint_7" type="box" pos="0.20 -0.4 0.0202" size="0.0009 1.4 0.0002" material="deck_seam" />\r
    <geom name="deck_joint_8" type="box" pos="0.60 -0.4 0.0202" size="0.0009 1.4 0.0002" material="deck_seam" />\r
    <geom name="deck_joint_9" type="box" pos="1.00 -0.4 0.0202" size="0.0009 1.4 0.0002" material="deck_seam" />\r
    <geom name="deck_joint_10" type="box" pos="1.40 -0.4 0.0202" size="0.0009 1.4 0.0002" material="deck_seam" />\r
    <geom name="deck_joint_11" type="box" pos="1.80 -0.4 0.0202" size="0.0009 1.4 0.0002" material="deck_seam" />\r
    <geom name="deck_joint_12" type="box" pos="2.20 -0.4 0.0202" size="0.0009 1.4 0.0002" material="deck_seam" />\r
    <geom name="deck_joint_13" type="box" pos="2.60 -0.4 0.0202" size="0.0009 1.4 0.0002" material="deck_seam" />\r
    <geom name="deck_joint_14" type="box" pos="3.00 -0.4 0.0202" size="0.0009 1.4 0.0002" material="deck_seam" />\r
    <geom name="deck_joint_15" type="box" pos="3.40 -0.4 0.0202" size="0.0009 1.4 0.0002" material="deck_seam" />\r
    <geom name="umould_arm_left" type="box" pos="-0.46 0.0346 0.63" size="0.035 0.004 0.005" rgba="0.22 0.74 0.97 1" contype="0" conaffinity="0" />\r
    <geom name="umould_arm_right" type="box" pos="-0.46 -0.0346 0.63" size="0.035 0.004 0.005" rgba="0.22 0.74 0.97 1" contype="0" conaffinity="0" />\r
    <geom name="umould_base" type="box" pos="-0.421 0 0.63" size="0.004 0.0386 0.005" rgba="0.22 0.74 0.97 1" contype="0" conaffinity="0" />\r
    <geom name="gauge_lens_barrel" type="cylinder" fromto="-0.46 0 0.188 -0.46 0 0.169" size="0.018" material="rubber" />\r
    <geom name="gauge_camera_case" type="box" pos="-0.46 0 0.141" size="0.036 0.028 0.028" material="instrument" />\r
    <geom name="gauge_fin0" type="box" pos="-0.46 0 0.121" size="0.038 0.029 0.0015" material="edge_steel" />\r
    <geom name="gauge_fin1" type="box" pos="-0.46 0 0.133" size="0.038 0.029 0.0015" material="edge_steel" />\r
    <geom name="gauge_fin2" type="box" pos="-0.46 0 0.145" size="0.038 0.029 0.0015" material="edge_steel" />\r
    <geom name="gauge_fin3" type="box" pos="-0.46 0 0.157" size="0.038 0.029 0.0015" material="edge_steel" />\r
    <geom name="gauge_camera_lamp" type="box" pos="-0.43 0.029 0.141" size="0.003 0.001 0.006" material="light_teal" />\r
    <geom name="main_surface" type="box" pos="0.6 0 0.638" size="1.6 0.1 0.002" material="clear_pu" class="support" />\r
    <geom name="main_return" type="box" pos="0.6 0 0.556" size="1.6 0.1 0.002" material="clear_pu" />\r
    <geom name="main_drum0" type="cylinder" fromto="-1 -0.102 0.597 -1 0.102 0.597" size="0.042" material="roller" />\r
    <geom name="main_drum1" type="cylinder" fromto="2.2 -0.102 0.597 2.2 0.102 0.597" size="0.042" material="roller" />\r
    <geom name="main_rail-1" type="box" pos="0.6 -0.1125 0.595" size="1.633 0.01 0.029" material="steel" />\r
    <geom name="main_edge-1" type="box" pos="0.6 -0.1125 0.629" size="1.633 0.006 0.004" material="dark_metal" />\r
    <geom name="main_bearing-1_0" type="box" pos="-1 -0.1185 0.595" size="0.034 0.015 0.028" material="bearing" />\r
    <geom name="main_shaft-1_0" type="cylinder" fromto="-1 -0.1125 0.597 -1 -0.1425 0.597" size="0.009" material="steel" />\r
    <geom name="main_bearing-1_1" type="box" pos="2.2 -0.1185 0.595" size="0.034 0.015 0.028" material="bearing" />\r
    <geom name="main_shaft-1_1" type="cylinder" fromto="2.2 -0.1125 0.597 2.2 -0.1425 0.597" size="0.009" material="steel" />\r
    <geom name="main_rail1" type="box" pos="0.6 0.1125 0.595" size="1.633 0.01 0.029" material="steel" />\r
    <geom name="main_edge1" type="box" pos="0.6 0.1125 0.629" size="1.633 0.006 0.004" material="dark_metal" />\r
    <geom name="main_bearing1_0" type="box" pos="-1 0.1185 0.595" size="0.034 0.015 0.028" material="bearing" />\r
    <geom name="main_shaft1_0" type="cylinder" fromto="-1 0.1125 0.597 -1 0.1425 0.597" size="0.009" material="steel" />\r
    <geom name="main_bearing1_1" type="box" pos="2.2 0.1185 0.595" size="0.034 0.015 0.028" material="bearing" />\r
    <geom name="main_shaft1_1" type="cylinder" fromto="2.2 0.1125 0.597 2.2 0.1425 0.597" size="0.009" material="steel" />\r
    <geom name="main_tie0" type="box" pos="-0.875 0 0.53" size="0.014 0.12 0.013" material="steel" />\r
    <geom name="main_idler0" type="cylinder" fromto="-0.875 -0.1 0.62 -0.875 0.1 0.62" size="0.015" material="roller" />\r
    <geom name="main_tie1" type="box" pos="-0.25 0 0.53" size="0.014 0.12 0.013" material="steel" />\r
    <geom name="main_idler1" type="cylinder" fromto="-0.25 -0.1 0.62 -0.25 0.1 0.62" size="0.015" material="roller" />\r
    <geom name="main_tie2" type="box" pos="0.375 0 0.53" size="0.014 0.12 0.013" material="steel" />\r
    <geom name="main_idler2" type="cylinder" fromto="0.375 -0.1 0.62 0.375 0.1 0.62" size="0.015" material="roller" />\r
    <geom name="main_tie3" type="box" pos="1 0 0.53" size="0.014 0.12 0.013" material="steel" />\r
    <geom name="main_idler3" type="cylinder" fromto="1 -0.1 0.62 1 0.1 0.62" size="0.015" material="roller" />\r
    <geom name="main_tie4" type="box" pos="1.625 0 0.53" size="0.014 0.12 0.013" material="steel" />\r
    <geom name="main_idler4" type="cylinder" fromto="1.625 -0.1 0.62 1.625 0.1 0.62" size="0.015" material="roller" />\r
    <geom name="main_tie5" type="box" pos="2.125 0 0.53" size="0.014 0.12 0.013" material="steel" />\r
    <geom name="main_idler5" type="cylinder" fromto="2.125 -0.1 0.62 2.125 0.1 0.62" size="0.015" material="roller" />\r
    <geom name="main_post0" type="box" pos="-0.87 0 0.291" size="0.021 0.024 0.285" material="steel" />\r
    <geom name="main_foot0" type="box" pos="-0.87 0 0.014" size="0.05 0.045 0.009" material="dark_metal" />\r
    <geom name="main_post1" type="box" pos="0.6 0 0.291" size="0.021 0.024 0.285" material="steel" />\r
    <geom name="main_foot1" type="box" pos="0.6 0 0.014" size="0.05 0.045 0.009" material="dark_metal" />\r
    <geom name="main_post2" type="box" pos="2.07 0 0.291" size="0.021 0.024 0.285" material="steel" />\r
    <geom name="main_foot2" type="box" pos="2.07 0 0.014" size="0.05 0.045 0.009" material="dark_metal" />\r
    <geom name="crab_pot_floor" type="box" pos="-1.5 0 0.56" size="0.45 0.45 0.006" rgba="0.20 0.24 0.29 1" contype="0" conaffinity="0" />\r
    <geom name="crab_pot_wall_xl" type="box" pos="-1.95 0 0.626" size="0.006 0.45 0.06" material="steel" contype="0" conaffinity="0" />\r
    <geom name="crab_pot_wall_xr" type="box" pos="-1.05 0 0.603" size="0.006 0.45 0.037" material="steel" contype="0" conaffinity="0" />\r
    <geom name="crab_pot_wall_yl" type="box" pos="-1.5 0.45 0.626" size="0.45 0.006 0.06" material="steel" contype="0" conaffinity="0" />\r
    <geom name="crab_pot_wall_yr" type="box" pos="-1.5 -0.45 0.626" size="0.45 0.006 0.06" material="steel" contype="0" conaffinity="0" />\r
    <geom name="hold_tube_0" type="box" pos="2.5000 0.0000 0.34" quat="1.000000 0 0 0.000000" size="0.006 0.05 0.32" material="steel" contype="0" conaffinity="0" />\r
    <geom name="hold_tube_1" type="box" pos="2.4927 0.0464 0.34" quat="0.987688 0 0 0.156434" size="0.006 0.05 0.32" material="steel" contype="0" conaffinity="0" />\r
    <geom name="hold_tube_2" type="box" pos="2.4714 0.0882 0.34" quat="0.951057 0 0 0.309017" size="0.006 0.05 0.32" material="steel" contype="0" conaffinity="0" />\r
    <geom name="hold_tube_3" type="box" pos="2.4382 0.1214 0.34" quat="0.891007 0 0 0.453990" size="0.006 0.05 0.32" material="steel" contype="0" conaffinity="0" />\r
    <geom name="hold_tube_4" type="box" pos="2.3964 0.1427 0.34" quat="0.809017 0 0 0.587785" size="0.006 0.05 0.32" material="steel" contype="0" conaffinity="0" />\r
    <geom name="hold_tube_5" type="box" pos="2.3500 0.1500 0.34" quat="0.707107 0 0 0.707107" size="0.006 0.05 0.32" material="steel" contype="0" conaffinity="0" />\r
    <geom name="hold_tube_6" type="box" pos="2.3036 0.1427 0.34" quat="0.587785 0 0 0.809017" size="0.006 0.05 0.32" material="steel" contype="0" conaffinity="0" />\r
    <geom name="hold_tube_7" type="box" pos="2.2618 0.1214 0.34" quat="0.453990 0 0 0.891007" size="0.006 0.05 0.32" material="steel" contype="0" conaffinity="0" />\r
    <geom name="hold_tube_8" type="box" pos="2.2286 0.0882 0.34" quat="0.309017 0 0 0.951057" size="0.006 0.05 0.32" material="steel" contype="0" conaffinity="0" />\r
    <geom name="hold_tube_9" type="box" pos="2.2073 0.0464 0.34" quat="0.156434 0 0 0.987688" size="0.006 0.05 0.32" material="steel" contype="0" conaffinity="0" />\r
    <geom name="hold_tube_10" type="box" pos="2.2000 0.0000 0.34" quat="0.000000 0 0 1.000000" size="0.006 0.05 0.32" material="steel" contype="0" conaffinity="0" />\r
    <geom name="hold_tube_11" type="box" pos="2.2073 -0.0464 0.34" quat="-0.156434 0 0 0.987688" size="0.006 0.05 0.32" material="steel" contype="0" conaffinity="0" />\r
    <geom name="hold_tube_12" type="box" pos="2.2286 -0.0882 0.34" quat="-0.309017 0 0 0.951057" size="0.006 0.05 0.32" material="steel" contype="0" conaffinity="0" />\r
    <geom name="hold_tube_13" type="box" pos="2.2618 -0.1214 0.34" quat="-0.453990 0 0 0.891007" size="0.006 0.05 0.32" material="steel" contype="0" conaffinity="0" />\r
    <geom name="hold_tube_14" type="box" pos="2.3036 -0.1427 0.34" quat="-0.587785 0 0 0.809017" size="0.006 0.05 0.32" material="steel" contype="0" conaffinity="0" />\r
    <geom name="hold_tube_15" type="box" pos="2.3500 -0.1500 0.34" quat="-0.707107 0 0 0.707107" size="0.006 0.05 0.32" material="steel" contype="0" conaffinity="0" />\r
    <geom name="hold_tube_16" type="box" pos="2.3964 -0.1427 0.34" quat="-0.809017 0 0 0.587785" size="0.006 0.05 0.32" material="steel" contype="0" conaffinity="0" />\r
    <geom name="hold_tube_17" type="box" pos="2.4382 -0.1214 0.34" quat="-0.891007 0 0 0.453990" size="0.006 0.05 0.32" material="steel" contype="0" conaffinity="0" />\r
    <geom name="hold_tube_18" type="box" pos="2.4714 -0.0882 0.34" quat="-0.951057 0 0 0.309017" size="0.006 0.05 0.32" material="steel" contype="0" conaffinity="0" />\r
    <geom name="hold_tube_19" type="box" pos="2.4927 -0.0464 0.34" quat="-0.987688 0 0 0.156434" size="0.006 0.05 0.32" material="steel" contype="0" conaffinity="0" />\r
    <geom name="reject_belt_surface" type="box" pos="0.73 -0.97 0.653" size="0.06 0.8 0.002" material="belt_teal" class="support" />\r
    <geom name="reject_belt_return" type="box" pos="0.73 -0.97 0.571" size="0.06 0.8 0.002" material="belt_teal" />\r
    <geom name="reject_belt_drum0" type="cylinder" fromto="0.658 -0.17 0.612 0.802 -0.17 0.612" size="0.042" material="roller" />\r
    <geom name="reject_belt_drum1" type="cylinder" fromto="0.658 -1.77 0.612 0.802 -1.77 0.612" size="0.042" material="roller" />\r
    <geom name="reject_belt_rail-1" type="box" pos="0.658 -0.97 0.61" size="0.01 0.82 0.029" material="steel" />\r
    <geom name="reject_belt_edge-1" type="box" pos="0.658 -0.97 0.644" size="0.006 0.82 0.004" material="dark_metal" />\r
    <geom name="reject_belt_bearing-1_0" type="box" pos="0.648 -0.17 0.61" size="0.015 0.034 0.028" material="bearing" />\r
    <geom name="reject_belt_shaft-1_0" type="cylinder" fromto="0.658 -0.17 0.612 0.628 -0.17 0.612" size="0.009" material="steel" />\r
    <geom name="reject_belt_bearing-1_1" type="box" pos="0.648 -1.77 0.61" size="0.015 0.034 0.028" material="bearing" />\r
    <geom name="reject_belt_shaft-1_1" type="cylinder" fromto="0.658 -1.77 0.612 0.628 -1.77 0.612" size="0.009" material="steel" />\r
    <geom name="reject_belt_rail1" type="box" pos="0.802 -0.97 0.61" size="0.01 0.82 0.029" material="steel" />\r
    <geom name="reject_belt_edge1" type="box" pos="0.802 -0.97 0.644" size="0.006 0.82 0.004" material="dark_metal" />\r
    <geom name="reject_belt_bearing1_0" type="box" pos="0.812 -0.17 0.61" size="0.015 0.034 0.028" material="bearing" />\r
    <geom name="reject_belt_shaft1_0" type="cylinder" fromto="0.802 -0.17 0.612 0.832 -0.17 0.612" size="0.009" material="steel" />\r
    <geom name="reject_belt_bearing1_1" type="box" pos="0.812 -1.77 0.61" size="0.015 0.034 0.028" material="bearing" />\r
    <geom name="reject_belt_shaft1_1" type="cylinder" fromto="0.802 -1.77 0.612 0.832 -1.77 0.612" size="0.009" material="steel" />\r
    <geom name="reject_belt_tie0" type="box" pos="0.73 -0.27 0.545" size="0.06 0.014 0.013" material="steel" />\r
    <geom name="reject_belt_tie1" type="box" pos="0.73 -0.55 0.545" size="0.06 0.014 0.013" material="steel" />\r
    <geom name="reject_belt_tie2" type="box" pos="0.73 -0.83 0.545" size="0.06 0.014 0.013" material="steel" />\r
    <geom name="reject_belt_tie3" type="box" pos="0.73 -1.11 0.545" size="0.06 0.014 0.013" material="steel" />\r
    <geom name="reject_belt_tie4" type="box" pos="0.73 -1.39 0.545" size="0.06 0.014 0.013" material="steel" />\r
    <geom name="reject_belt_tie5" type="box" pos="0.73 -1.67 0.545" size="0.06 0.014 0.013" material="steel" />\r
    <geom name="reject_belt_post0" type="box" pos="0.73 -0.37 0.3055" size="0.021 0.024 0.2755" material="steel" />\r
    <geom name="reject_belt_foot0" type="box" pos="0.73 -0.37 0.029" size="0.05 0.045 0.009" material="dark_metal" />\r
    <geom name="reject_belt_bracket0" type="box" pos="0.73 -0.37 0.575" size="0.05 0.05 0.006" material="dark_metal" />\r
    <geom name="reject_belt_post1" type="box" pos="0.73 -1.57 0.3055" size="0.021 0.024 0.2755" material="steel" />\r
    <geom name="reject_belt_foot1" type="box" pos="0.73 -1.57 0.029" size="0.05 0.045 0.009" material="dark_metal" />\r
    <geom name="reject_belt_bracket1" type="box" pos="0.73 -1.57 0.575" size="0.05 0.05 0.006" material="dark_metal" />\r
    <geom name="reject2_belt_surface" type="box" pos="2.04 -0.97 0.653" size="0.06 0.8 0.002" material="belt_teal" class="support" />\r
    <geom name="reject2_belt_return" type="box" pos="2.04 -0.97 0.571" size="0.06 0.8 0.002" material="belt_teal" />\r
    <geom name="reject2_belt_drum0" type="cylinder" fromto="1.968 -0.17 0.612 2.112 -0.17 0.612" size="0.042" material="roller" />\r
    <geom name="reject2_belt_drum1" type="cylinder" fromto="1.968 -1.77 0.612 2.112 -1.77 0.612" size="0.042" material="roller" />\r
    <geom name="reject2_belt_rail-1" type="box" pos="1.968 -0.97 0.61" size="0.01 0.82 0.029" material="steel" />\r
    <geom name="reject2_belt_edge-1" type="box" pos="1.968 -0.97 0.644" size="0.006 0.82 0.004" material="dark_metal" />\r
    <geom name="reject2_belt_bearing-1_0" type="box" pos="1.958 -0.17 0.61" size="0.015 0.034 0.028" material="bearing" />\r
    <geom name="reject2_belt_shaft-1_0" type="cylinder" fromto="1.968 -0.17 0.612 1.938 -0.17 0.612" size="0.009" material="steel" />\r
    <geom name="reject2_belt_bearing-1_1" type="box" pos="1.958 -1.77 0.61" size="0.015 0.034 0.028" material="bearing" />\r
    <geom name="reject2_belt_shaft-1_1" type="cylinder" fromto="1.968 -1.77 0.612 1.938 -1.77 0.612" size="0.009" material="steel" />\r
    <geom name="reject2_belt_rail1" type="box" pos="2.112 -0.97 0.61" size="0.01 0.82 0.029" material="steel" />\r
    <geom name="reject2_belt_edge1" type="box" pos="2.112 -0.97 0.644" size="0.006 0.82 0.004" material="dark_metal" />\r
    <geom name="reject2_belt_bearing1_0" type="box" pos="2.122 -0.17 0.61" size="0.015 0.034 0.028" material="bearing" />\r
    <geom name="reject2_belt_shaft1_0" type="cylinder" fromto="2.112 -0.17 0.612 2.142 -0.17 0.612" size="0.009" material="steel" />\r
    <geom name="reject2_belt_bearing1_1" type="box" pos="2.122 -1.77 0.61" size="0.015 0.034 0.028" material="bearing" />\r
    <geom name="reject2_belt_shaft1_1" type="cylinder" fromto="2.112 -1.77 0.612 2.142 -1.77 0.612" size="0.009" material="steel" />\r
    <geom name="reject2_belt_tie0" type="box" pos="2.04 -0.27 0.545" size="0.06 0.014 0.013" material="steel" />\r
    <geom name="reject2_belt_tie1" type="box" pos="2.04 -0.55 0.545" size="0.06 0.014 0.013" material="steel" />\r
    <geom name="reject2_belt_tie2" type="box" pos="2.04 -0.83 0.545" size="0.06 0.014 0.013" material="steel" />\r
    <geom name="reject2_belt_tie3" type="box" pos="2.04 -1.11 0.545" size="0.06 0.014 0.013" material="steel" />\r
    <geom name="reject2_belt_tie4" type="box" pos="2.04 -1.39 0.545" size="0.06 0.014 0.013" material="steel" />\r
    <geom name="reject2_belt_tie5" type="box" pos="2.04 -1.67 0.545" size="0.06 0.014 0.013" material="steel" />\r
    <geom name="reject2_belt_post0" type="box" pos="2.04 -0.37 0.3055" size="0.021 0.024 0.2755" material="steel" />\r
    <geom name="reject2_belt_foot0" type="box" pos="2.04 -0.37 0.029" size="0.05 0.045 0.009" material="dark_metal" />\r
    <geom name="reject2_belt_bracket0" type="box" pos="2.04 -0.37 0.575" size="0.05 0.05 0.006" material="dark_metal" />\r
    <geom name="reject2_belt_post1" type="box" pos="2.04 -1.57 0.3055" size="0.021 0.024 0.2755" material="steel" />\r
    <geom name="reject2_belt_foot1" type="box" pos="2.04 -1.57 0.029" size="0.05 0.045 0.009" material="dark_metal" />\r
    <geom name="reject2_belt_bracket1" type="box" pos="2.04 -1.57 0.575" size="0.05 0.05 0.006" material="dark_metal" />\r
    <geom name="vframe_postL" type="box" pos="-0.62 0.177 0.65" size="0.013 0.013 0.65" rgba="0.42 0.50 0.58 1" />\r
    <geom name="vframe_postM" type="box" pos="-0.28 0.177 0.65" size="0.013 0.013 0.65" rgba="0.42 0.50 0.58 1" />\r
    <geom name="vframe_postR" type="box" pos="0.06 0.177 0.65" size="0.013 0.013 0.65" rgba="0.42 0.50 0.58 1" />\r
    <geom name="vframe_footL" type="box" pos="-0.62 0.177 0.008" size="0.048 0.048 0.008" rgba="0.42 0.50 0.58 1" />\r
    <geom name="vframe_footM" type="box" pos="-0.28 0.177 0.008" size="0.048 0.048 0.008" rgba="0.42 0.50 0.58 1" />\r
    <geom name="vframe_footR" type="box" pos="0.06 0.177 0.008" size="0.048 0.048 0.008" rgba="0.42 0.50 0.58 1" />\r
    <geom name="vframe_beam" type="box" pos="-0.28 0.177 1.3" size="0.353 0.012 0.013" rgba="0.46 0.54 0.62 1" />\r
    <geom name="vframe_dropG" type="box" pos="-0.46 0.177 1.2335" size="0.012 0.012 0.0665" rgba="0.46 0.54 0.62 1" />\r
    <geom name="vframe_dropT" type="box" pos="-0.12 0.177 1.2335" size="0.012 0.012 0.0665" rgba="0.46 0.54 0.62 1" />\r
    <geom name="vframe_armG" type="box" pos="-0.46 0.0885 1.167" size="0.012 0.0885 0.012" rgba="0.46 0.54 0.62 1" />\r
    <geom name="vframe_armT" type="box" pos="-0.12 0.0885 1.167" size="0.012 0.0885 0.012" rgba="0.46 0.54 0.62 1" />\r
    <geom name="vframe_railLow" type="box" pos="-0.45 0.177 0.141" size="0.17 0.012 0.012" rgba="0.46 0.54 0.62 1" />\r
    <geom name="vframe_armB" type="box" pos="-0.46 0.0885 0.141" size="0.012 0.0885 0.012" rgba="0.46 0.54 0.62 1" />\r
    <camera name="gauge" pos="-0.46 0 0.19" xyaxes="0 -1 0 -1 0 0" fovy="20.7777156" resolution="2592 1944" />\r
    <camera name="top" pos="-0.46 0 1.09" xyaxes="0 -1 0 1 0 0" fovy="20.7777156" resolution="2592 1944" />\r
    <geom name="top_lens_barrel" type="cylinder" fromto="-0.46 0 1.092 -0.46 0 1.111" size="0.018" material="rubber" />\r
    <geom name="top_camera_case" type="box" pos="-0.46 0 1.139" size="0.036 0.028 0.028" material="instrument" />\r
    <geom name="top_fin0" type="box" pos="-0.46 0 1.119" size="0.038 0.029 0.0015" material="edge_steel" />\r
    <geom name="top_fin1" type="box" pos="-0.46 0 1.131" size="0.038 0.029 0.0015" material="edge_steel" />\r
    <geom name="top_fin2" type="box" pos="-0.46 0 1.143" size="0.038 0.029 0.0015" material="edge_steel" />\r
    <geom name="top_fin3" type="box" pos="-0.46 0 1.155" size="0.038 0.029 0.0015" material="edge_steel" />\r
    <geom name="top_camera_lamp" type="box" pos="-0.43 0.029 1.139" size="0.003 0.001 0.006" material="light_teal" />\r
    <camera name="bottom" pos="-0.12 0 1.09" xyaxes="0 -1 0 1 0 0" fovy="20.7777156" resolution="2592 1944" />\r
    <geom name="bottom_lens_barrel" type="cylinder" fromto="-0.12 0 1.092 -0.12 0 1.111" size="0.018" material="rubber" />\r
    <geom name="bottom_camera_case" type="box" pos="-0.12 0 1.139" size="0.036 0.028 0.028" material="instrument" />\r
    <geom name="bottom_fin0" type="box" pos="-0.12 0 1.119" size="0.038 0.029 0.0015" material="edge_steel" />\r
    <geom name="bottom_fin1" type="box" pos="-0.12 0 1.131" size="0.038 0.029 0.0015" material="edge_steel" />\r
    <geom name="bottom_fin2" type="box" pos="-0.12 0 1.143" size="0.038 0.029 0.0015" material="edge_steel" />\r
    <geom name="bottom_fin3" type="box" pos="-0.12 0 1.155" size="0.038 0.029 0.0015" material="edge_steel" />\r
    <geom name="bottom_camera_lamp" type="box" pos="-0.09 0.029 1.139" size="0.003 0.001 0.006" material="light_teal" />\r
    <site name="cal_0" pos="-0.075 0.095 0.64" size="0.001" group="5" rgba="1 1 1 0" />\r
    <geom name="calibration_edge0" type="cylinder" fromto="-0.075 0.095 0.64 -0.075 0.075 0.64" size="0.0007" material="calibration" />\r
    <site name="cal_1" pos="-0.075 0.075 0.64" size="0.001" group="5" rgba="1 1 1 0" />\r
    <geom name="calibration_edge1" type="cylinder" fromto="-0.075 0.075 0.64 -0.055 0.075 0.64" size="0.0007" material="calibration" />\r
    <site name="cal_2" pos="-0.055 0.075 0.64" size="0.001" group="5" rgba="1 1 1 0" />\r
    <geom name="calibration_edge2" type="cylinder" fromto="-0.055 0.075 0.64 -0.055 0.095 0.64" size="0.0007" material="calibration" />\r
    <site name="cal_3" pos="-0.055 0.095 0.64" size="0.001" group="5" rgba="1 1 1 0" />\r
    <site name="gauge_cal_0" pos="-0.495 0.0306 0.63" size="0.001" group="5" rgba="1 1 1 0" />\r
    <site name="gauge_cal_1" pos="-0.495 -0.0306 0.63" size="0.001" group="5" rgba="1 1 1 0" />\r
    <site name="gauge_cal_2" pos="-0.425 -0.0306 0.63" size="0.001" group="5" rgba="1 1 1 0" />\r
    <site name="gauge_cal_3" pos="-0.425 0.0306 0.63" size="0.001" group="5" rgba="1 1 1 0" />\r
    <geom name="calibration_edge3" type="cylinder" fromto="-0.055 0.095 0.64 -0.075 0.095 0.64" size="0.0007" material="calibration" />\r
    <site name="inspection_origin" pos="-0.12 0 0.64" size="0.001" group="5" rgba="1 1 1 0" />\r
    <site name="hold_out" pos="1.1 0 0.485" size="0.001" group="5" rgba="1 1 1 0" />\r
    <site name="reject_out" pos="1.1 -0.3 0.485" size="0.001" group="5" rgba="1 1 1 0" />\r
    <geom name="a1_mount" type="box" pos="-0.91 -0.157 0.65" size="0.075 0.026 0.08" group="4" rgba="0 0 0 0" contype="0" conaffinity="0" />\r
    <body name="a1_carriage" pos="-0.91 0 0.66543335" euler="0 0 1.5707963">\r
      <joint name="a1_lift" type="slide" axis="0 0 1" range="0 0.13" damping="10" armature="0.003" />\r
      <geom name="a1_shuttle" type="box" pos="0 -0.154 0.006" size="0.045 0.025 0.042" group="4" rgba="0 0 0 0" contype="0" conaffinity="0" />\r
      <body name="a1_fork">\r
        <joint name="a1_roll" type="hinge" axis="0 1 0" range="0 3.14159265" damping="0.55" armature="0.004" />\r
        <geom name="a1_spindle" type="cylinder" fromto="0 -0.158 0 0 -0.102 0" size="0.014" group="4" rgba="0 0 0 0" contype="0" conaffinity="0" />\r
        <geom name="a1_yoke" type="box" pos="0 -0.108 -0.010716675" size="0.04 0.01 0.011574009" group="4" rgba="0 0 0 0" contype="0" conaffinity="0" />\r
        <geom name="a1_tine0" type="box" pos="-0.03 -0.002 -0.02143335" size="0.005 0.101 0.0016" class="support" group="4" rgba="0 0 0 0" contype="0" conaffinity="0" />\r
        <geom name="a1_tine1" type="box" pos="0.03 -0.002 -0.02143335" size="0.005 0.101 0.0016" class="support" group="4" rgba="0 0 0 0" contype="0" conaffinity="0" />\r
      </body>\r
    </body>\r
    <geom name="a2_actuator_case" type="box" pos="0.25 0.222 0.693" size="0.052 0.087 0.038" group="4" rgba="0 0 0 0" contype="0" conaffinity="0" />\r
    <body name="a2_shuttle" pos="0.25 0.117 0.668">\r
      <joint name="a2_push" type="slide" axis="0 -1 0" range="0 0.405" damping="10" armature="0.003" />\r
      <geom name="a2_platen" type="box" pos="0 0.004 0" size="0.071 0.004 0.025" group="4" rgba="0 0 0 0" contype="0" conaffinity="0" />\r
      <geom name="a2_guide0" type="cylinder" fromto="-0.031 0.01 0.007 -0.031 0.136 0.007" size="0.005" group="4" rgba="0 0 0 0" contype="0" conaffinity="0" />\r
      <geom name="a2_guide1" type="cylinder" fromto="0.031 0.01 0.007 0.031 0.136 0.007" size="0.005" group="4" rgba="0 0 0 0" contype="0" conaffinity="0" />\r
    </body>\r
    <body name="a3_x_carriage">\r
      <inertial pos="0 0 0" mass="0.02" diaginertia="2e-5 2e-5 2e-5" />\r
      <joint name="a3_x" type="slide" axis="1 0 0" range="-0.7 3.30" damping="10" armature="0.003" />\r
      <body name="a3_fork">\r
        <inertial pos="0 0 0" mass="0.02" diaginertia="2e-5 2e-5 2e-5" />\r
        <joint name="a3_y" type="slide" axis="0 1 0" range="-0.33 0.34" damping="10" armature="0.003" />\r
      <body name="r3_base" pos="1.87 -0.15 0.6" childclass="so101" euler="0 0 3.141592653589793">\r
      <inertial pos="0.0137179 -5.19711e-05 0.0334843" mass="0.147" fullinertia="0.000114686 0.000136117 0.000130364 -4.59787e-07 4.97151e-06 9.75275e-08" />\r
\r
      <geom type="mesh" class="visual" pos="-0.006365 -9.9e-05 -0.0024" quat="1 1 1 1" mesh="base_motor_holder_so101_v1" material="base_motor_holder_so101_v1_material" />\r
\r
      <geom type="mesh" class="visual" pos="-0.006365 0 -0.0024" quat="1 1 1 1" mesh="base_so101_v2" material="base_so101_v2_material" />\r
\r
      <geom type="mesh" class="visual" pos="0.0263353 0 0.0437" quat="1 0 0 0" mesh="sts3215_03a_v1" material="sts3215_03a_v1_material" />\r
\r
      <geom type="mesh" class="visual" pos="-0.0309827 -0.000199 0.0474" quat="1 1 1 1" mesh="waveshare_mounting_plate_so101_v2" material="waveshare_mounting_plate_so101_v2_material" />\r
\r
      <site group="3" name="r3_baseframe" pos="0 0 0" quat="1 0 0 0" />\r
\r
      <body name="r3_shoulder" pos="0.0388353 0 0.0624" quat="0 0 -1 0">\r
\r
        <joint axis="0 0 1" name="r3_shoulder_pan" type="hinge" range="-1.91986 1.91986" class="sts3215" />\r
        <inertial pos="-0.0307604 -1.7e-05 -0.0252713" mass="0.100006" fullinertia="8.3759e-05 8.10403e-05 2.39783e-05 7.55525e-08 -1.16342e-06 1.54663e-07" />\r
\r
        <geom type="mesh" class="visual" pos="-0.030399 0.000422 -0.0417" quat="1 1 1 -1" mesh="sts3215_03a_v1" material="sts3215_03a_v1_material" />\r
        <geom type="mesh" class="visual" pos="-0.067599 -0.0001778 0.01585" quat="1 1 -1 1" mesh="motor_holder_so101_base_v1" material="motor_holder_so101_base_v1_material" />\r
        <geom type="mesh" class="visual" pos="0.012201 2.2e-05 0.0464" quat="1 -1 0 0" mesh="rotation_pitch_so101_v1" material="rotation_pitch_so101_v1_material" />\r
\r
        <body name="r3_upper_arm" pos="-0.0303992 -0.0182778 -0.0542" quat="1 -1 -1 -1">\r
\r
          <joint axis="0 0 1" name="r3_shoulder_lift" type="hinge" range="-1.7453293 1.7453293" class="sts3215" />\r
          <inertial pos="-0.089847 -0.008382 0.018409" mass="0.103" fullinertia="4.08002e-05 0.000147318 0.000142487 -1.97819e-05 -4.03016e-08 8.97326e-09" />\r
\r
          <geom type="mesh" class="visual" pos="-0.11257 -0.0155 0.0187" quat="0 -1 1 0" mesh="sts3215_03a_v1" material="sts3215_03a_v1_material" />\r
          <geom type="mesh" class="visual" pos="-0.065085 0.012 0.0182" quat="0 1 0 0" mesh="upper_arm_so101_v1" material="upper_arm_so101_v1_material" />\r
          <body name="r3_lower_arm" pos="-0.11257 -0.028 0" quat="1 0 0 1">\r
\r
\r
            <joint axis="0 0 1" name="r3_elbow_flex" type="hinge" range="-1.69 1.69" class="sts3215" />\r
            <inertial pos="-0.098070 0.0032438 0.018283" mass="0.104" fullinertia="2.87438e-05 0.000159844 0.00014529 7.41152e-06 1.26409e-06 -4.90188e-08" />\r
\r
            <geom type="mesh" class="visual" pos="-0.06485 -0.032 0.0182" quat="0 1 0 0" mesh="under_arm_so101_v1" material="under_arm_so101_v1_material" />\r
            <geom type="mesh" class="visual" pos="-0.06485 -0.032 0.018" quat="0 -1 0 0" mesh="motor_holder_so101_wrist_v1" material="motor_holder_so101_wrist_v1_material" />\r
            <geom type="mesh" class="visual" pos="-0.1224 0.0052 0.0187" quat="0 0 1 0" mesh="sts3215_03a_v1" material="sts3215_03a_v1_material" />\r
\r
            <body name="r3_wrist" pos="-0.1349 0.0052 0" quat="1 0 0 -1">\r
\r
              <joint axis="0 0 1" name="r3_wrist_flex" type="hinge" range="-1.658063 1.658063" class="sts3215" />\r
              <inertial pos="-0.000103312 -0.0386143 0.0281156" mass="0.079" fullinertia="3.68263e-05 2.5391e-05 2.1e-05 1.7893e-08 -5.28128e-08 3.6412e-06" />\r
\r
              <geom type="mesh" class="visual" pos="0 -0.0424 0.0306" quat="1 1 1 -1" mesh="sts3215_03a_no_horn_v1" material="sts3215_03a_no_horn_v1_material" />\r
              <geom type="mesh" class="visual" pos="0 -0.028 0.0181" quat="1 -1 -1 -1" mesh="wrist_roll_pitch_so101_v2" material="wrist_roll_pitch_so101_v2_material" />\r
              <body name="r3_gripper" pos="5.55112e-17 -0.0611 0.0181" quat="0.0172091 -0.0172091 0.706897 0.706897">\r
\r
                <joint axis="0 0 1" name="r3_wrist_roll" type="hinge" range="-2.7438473 2.8412063" class="sts3215" />\r
                <inertial pos="0.000214 0.000245 -0.025187" mass="0.087" fullinertia="2.75087e-05 4.33657e-05 3.45059e-05 -3.35241e-07 -5.7352e-06 -5.17847e-08" />\r
\r
                <geom type="mesh" class="visual" pos="0.0077 0.0001 -0.0234" quat="1 -1 0 0" mesh="sts3215_03a_v1" material="sts3215_03a_v1_material" />\r
\r
                <geom type="mesh" class="visual" pos="0 -0.000218 0.00095" quat="0 1 0 0" mesh="wrist_roll_follower_so101_v1" material="wrist_roll_follower_so101_v1_material" />\r
                <site group="3" name="r3_gripperframe" pos="0.012 -0.000218 -0.098127" quat="1 0 1 0" />\r
\r
                <body name="r3_camera_mount">\r
                  <camera name="r3_wrist_cam" mode="fixed" pos="-0.00296 0.05436 -0.05310" quat="0.958280 -0.285792 -0.001556 0.004547" fovy="61" />\r
                  <geom type="mesh" mass="0.012" class="visual" pos="0 -0.000218 0.00095" quat="0 1 0 0" mesh="wrist_roll_follower_so101_camera_mount" material="wrist_roll_follower_so101_v1_material" />\r
                  </body>\r
\r
                <body name="r3_moving_jaw_so101_v1" pos="0.0202 0.0188 -0.0234" quat="1 1 0 0">\r
\r
                  <joint axis="0 0 1" name="r3_gripper" type="hinge" range="-0.174533 1.7453292" class="sts3215" />\r
                  <inertial pos="-0.001575 -0.0300244 0.0192755" mass="0.012" fullinertia="6.61427e-06 1.89032e-06 5.28738e-06 -3.19807e-07 -5.90717e-09 -1.09945e-07" />\r
\r
                  <geom type="mesh" class="visual" pos="0 0 0.0189" quat="1 0 0 0" mesh="moving_jaw_so101_v1" material="moving_jaw_so101_v1_material" />\r
\r
                  </body>\r
              <site name="r3_tcp" pos="-0.0081 0 -0.101" size=".002" /><camera name="wrist3" pos="0.01 -.055 -.015" xyaxes="1 0 0 0 .85 .53" fovy="72" /></body>\r
            </body>\r
          </body>\r
        </body>\r
      </body>\r
    </body>\r
  </body>\r
    </body>\r
    <body name="crab00" pos="-0.87 0 0.642">\r
      <freejoint name="crab00_free" />\r
      <inertial pos="0 0 0.021" mass="0.14" diaginertia="0.00026 0.00014 0.0003" />\r
      <geom name="crab00_Carapace_solid_shell" type="mesh" mesh="Carapace_solid_shell" material="mat_Carapace_solid_shell" group="2" />\r
      <geom name="crab00_Carapace_spines_and_tubercles" type="mesh" mesh="Carapace_spines_and_tubercles" material="mat_Carapace_spines_and_tubercles" group="2" />\r
      <geom name="crab00_Ventral_plates_and_tucked_P5" type="mesh" mesh="Ventral_plates_and_tucked_P5" material="mat_Ventral_plates_and_tucked_P5" group="1" />\r
      <geom name="crab00_Rostrum_mouthparts_and_antennae" type="mesh" mesh="Rostrum_mouthparts_and_antennae" material="mat_Rostrum_mouthparts_and_antennae" group="1" />\r
      <geom name="crab00_Corneas" type="mesh" mesh="Corneas" material="mat_Corneas" group="1" />\r
      <geom name="crab00_L_cheliped_cutter" type="mesh" mesh="L_cheliped_cutter" material="mat_L_cheliped_cutter" group="1" />\r
      <geom name="crab00_L_walking_leg_1" type="mesh" mesh="L_walking_leg_1" material="mat_L_walking_leg_1" group="1" />\r
      <geom name="crab00_L_walking_leg_2" type="mesh" mesh="L_walking_leg_2" material="mat_L_walking_leg_2" group="1" />\r
      <geom name="crab00_L_walking_leg_3" type="mesh" mesh="L_walking_leg_3" material="mat_L_walking_leg_3" group="1" />\r
      <geom name="crab00_R_cheliped_crusher" type="mesh" mesh="R_cheliped_crusher" material="mat_R_cheliped_crusher" group="1" />\r
      <geom name="crab00_R_walking_leg_1" type="mesh" mesh="R_walking_leg_1" material="mat_R_walking_leg_1" group="1" />\r
      <geom name="crab00_R_walking_leg_2" type="mesh" mesh="R_walking_leg_2" material="mat_R_walking_leg_2" group="1" />\r
      <geom name="crab00_R_walking_leg_3" type="mesh" mesh="R_walking_leg_3" material="mat_R_walking_leg_3" group="1" />\r
      <geom name="crab00_shell_proxy" type="ellipsoid" pos="-0.00108 0 0.02772" size="0.02808 0.02988 0.01116" class="crab_contact" />\r
      <geom name="crab00_gauge_proxy_-1" type="capsule" fromto="-0.0054 0.02628 0.02304 -0.0054 0.03168 0.025272" size="0.00036" class="crab_contact" />\r
      <geom name="crab00_leg_-1_0_0" type="capsule" fromto="0.01224 0.01872 0.02052 0.04176 0.0612 0.04284" size="0.00288" class="crab_contact" />\r
      <geom name="crab00_leg_-1_0_1" type="capsule" fromto="0.04176 0.0612 0.04284 0.054 0.09504 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab00_leg_-1_1_0" type="capsule" fromto="0.00036 0.01872 0.02016 0.00648 0.0684 0.04536" size="0.00288" class="crab_contact" />\r
      <geom name="crab00_leg_-1_1_1" type="capsule" fromto="0.00648 0.0684 0.04536 -0.00576 0.1116 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab00_leg_-1_2_0" type="capsule" fromto="-0.0108 0.01656 0.02016 -0.03528 0.054 0.03996" size="0.00288" class="crab_contact" />\r
      <geom name="crab00_leg_-1_2_1" type="capsule" fromto="-0.03528 0.054 0.03996 -0.06336 0.08496 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab00_gauge_proxy_1" type="capsule" fromto="-0.0054 -0.02628 0.02304 -0.0054 -0.03168 0.025272" size="0.00036" class="crab_contact" />\r
      <geom name="crab00_leg_1_0_0" type="capsule" fromto="0.01224 -0.01872 0.02052 0.04176 -0.0612 0.04284" size="0.00288" class="crab_contact" />\r
      <geom name="crab00_leg_1_0_1" type="capsule" fromto="0.04176 -0.0612 0.04284 0.054 -0.09504 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab00_leg_1_1_0" type="capsule" fromto="0.00036 -0.01872 0.02016 0.00648 -0.0684 0.04536" size="0.00288" class="crab_contact" />\r
      <geom name="crab00_leg_1_1_1" type="capsule" fromto="0.00648 -0.0684 0.04536 -0.00576 -0.1116 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab00_leg_1_2_0" type="capsule" fromto="-0.0108 -0.01656 0.02016 -0.03528 -0.054 0.03996" size="0.00288" class="crab_contact" />\r
      <geom name="crab00_leg_1_2_1" type="capsule" fromto="-0.03528 -0.054 0.03996 -0.06336 -0.08496 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab00_dorsal_knee_stop" type="sphere" pos="0.00648 0.06876 0.050146722" size="0.00072" class="crab_contact" />\r
      <site name="crab00_tip_-1" pos="-0.0054 0.03204 0.025272" size="0.001" group="5" rgba="1 1 1 0" />\r
      <site name="crab00_tip_1" pos="-0.0054 -0.03204 0.025272" size="0.001" group="5" rgba="1 1 1 0" />\r
    </body>\r
    <body name="crab01" pos="3.3 -0.9 0.202">\r
      <freejoint name="crab01_free" />\r
      <inertial pos="0 0 0.021" mass="0.14" diaginertia="0.00026 0.00014 0.0003" />\r
      <geom name="crab01_Carapace_solid_shell" type="mesh" mesh="Carapace_solid_shell" material="mat_Carapace_solid_shell" group="2" />\r
      <geom name="crab01_Carapace_spines_and_tubercles" type="mesh" mesh="Carapace_spines_and_tubercles" material="mat_Carapace_spines_and_tubercles" group="2" />\r
      <geom name="crab01_Ventral_plates_and_tucked_P5" type="mesh" mesh="Ventral_plates_and_tucked_P5" material="mat_Ventral_plates_and_tucked_P5" group="1" />\r
      <geom name="crab01_Rostrum_mouthparts_and_antennae" type="mesh" mesh="Rostrum_mouthparts_and_antennae" material="mat_Rostrum_mouthparts_and_antennae" group="1" />\r
      <geom name="crab01_Corneas" type="mesh" mesh="Corneas" material="mat_Corneas" group="1" />\r
      <geom name="crab01_L_cheliped_cutter" type="mesh" mesh="L_cheliped_cutter" material="mat_L_cheliped_cutter" group="1" />\r
      <geom name="crab01_L_walking_leg_1" type="mesh" mesh="L_walking_leg_1" material="mat_L_walking_leg_1" group="1" />\r
      <geom name="crab01_L_walking_leg_2" type="mesh" mesh="L_walking_leg_2" material="mat_L_walking_leg_2" group="1" />\r
      <geom name="crab01_L_walking_leg_3" type="mesh" mesh="L_walking_leg_3" material="mat_L_walking_leg_3" group="1" />\r
      <geom name="crab01_R_cheliped_crusher" type="mesh" mesh="R_cheliped_crusher" material="mat_R_cheliped_crusher" group="1" />\r
      <geom name="crab01_R_walking_leg_1" type="mesh" mesh="R_walking_leg_1" material="mat_R_walking_leg_1" group="1" />\r
      <geom name="crab01_R_walking_leg_2" type="mesh" mesh="R_walking_leg_2" material="mat_R_walking_leg_2" group="1" />\r
      <geom name="crab01_R_walking_leg_3" type="mesh" mesh="R_walking_leg_3" material="mat_R_walking_leg_3" group="1" />\r
      <geom name="crab01_shell_proxy" type="ellipsoid" pos="-0.00108 0 0.02772" size="0.02808 0.02988 0.01116" class="crab_contact" />\r
      <geom name="crab01_gauge_proxy_-1" type="capsule" fromto="-0.0054 0.02628 0.02304 -0.0054 0.03168 0.025272" size="0.00036" class="crab_contact" />\r
      <geom name="crab01_leg_-1_0_0" type="capsule" fromto="0.01224 0.01872 0.02052 0.04176 0.0612 0.04284" size="0.00288" class="crab_contact" />\r
      <geom name="crab01_leg_-1_0_1" type="capsule" fromto="0.04176 0.0612 0.04284 0.054 0.09504 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab01_leg_-1_1_0" type="capsule" fromto="0.00036 0.01872 0.02016 0.00648 0.0684 0.04536" size="0.00288" class="crab_contact" />\r
      <geom name="crab01_leg_-1_1_1" type="capsule" fromto="0.00648 0.0684 0.04536 -0.00576 0.1116 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab01_leg_-1_2_0" type="capsule" fromto="-0.0108 0.01656 0.02016 -0.03528 0.054 0.03996" size="0.00288" class="crab_contact" />\r
      <geom name="crab01_leg_-1_2_1" type="capsule" fromto="-0.03528 0.054 0.03996 -0.06336 0.08496 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab01_gauge_proxy_1" type="capsule" fromto="-0.0054 -0.02628 0.02304 -0.0054 -0.03168 0.025272" size="0.00036" class="crab_contact" />\r
      <geom name="crab01_leg_1_0_0" type="capsule" fromto="0.01224 -0.01872 0.02052 0.04176 -0.0612 0.04284" size="0.00288" class="crab_contact" />\r
      <geom name="crab01_leg_1_0_1" type="capsule" fromto="0.04176 -0.0612 0.04284 0.054 -0.09504 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab01_leg_1_1_0" type="capsule" fromto="0.00036 -0.01872 0.02016 0.00648 -0.0684 0.04536" size="0.00288" class="crab_contact" />\r
      <geom name="crab01_leg_1_1_1" type="capsule" fromto="0.00648 -0.0684 0.04536 -0.00576 -0.1116 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab01_leg_1_2_0" type="capsule" fromto="-0.0108 -0.01656 0.02016 -0.03528 -0.054 0.03996" size="0.00288" class="crab_contact" />\r
      <geom name="crab01_leg_1_2_1" type="capsule" fromto="-0.03528 -0.054 0.03996 -0.06336 -0.08496 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab01_dorsal_knee_stop" type="sphere" pos="0.00648 0.06876 0.050146722" size="0.00072" class="crab_contact" />\r
      <site name="crab01_tip_-1" pos="-0.0054 0.03204 0.025272" size="0.001" group="5" rgba="1 1 1 0" />\r
      <site name="crab01_tip_1" pos="-0.0054 -0.03204 0.025272" size="0.001" group="5" rgba="1 1 1 0" />\r
    </body>\r
    <body name="crab02" pos="3.6 -0.9 0.202">\r
      <freejoint name="crab02_free" />\r
      <inertial pos="0 0 0.021" mass="0.14" diaginertia="0.00026 0.00014 0.0003" />\r
      <geom name="crab02_Carapace_solid_shell" type="mesh" mesh="Carapace_solid_shell" material="mat_Carapace_solid_shell" group="2" />\r
      <geom name="crab02_Carapace_spines_and_tubercles" type="mesh" mesh="Carapace_spines_and_tubercles" material="mat_Carapace_spines_and_tubercles" group="2" />\r
      <geom name="crab02_Ventral_plates_and_tucked_P5" type="mesh" mesh="Ventral_plates_and_tucked_P5" material="mat_Ventral_plates_and_tucked_P5" group="1" />\r
      <geom name="crab02_Rostrum_mouthparts_and_antennae" type="mesh" mesh="Rostrum_mouthparts_and_antennae" material="mat_Rostrum_mouthparts_and_antennae" group="1" />\r
      <geom name="crab02_Corneas" type="mesh" mesh="Corneas" material="mat_Corneas" group="1" />\r
      <geom name="crab02_L_cheliped_cutter" type="mesh" mesh="L_cheliped_cutter" material="mat_L_cheliped_cutter" group="1" />\r
      <geom name="crab02_L_walking_leg_1" type="mesh" mesh="L_walking_leg_1" material="mat_L_walking_leg_1" group="1" />\r
      <geom name="crab02_L_walking_leg_2" type="mesh" mesh="L_walking_leg_2" material="mat_L_walking_leg_2" group="1" />\r
      <geom name="crab02_L_walking_leg_3" type="mesh" mesh="L_walking_leg_3" material="mat_L_walking_leg_3" group="1" />\r
      <geom name="crab02_R_cheliped_crusher" type="mesh" mesh="R_cheliped_crusher" material="mat_R_cheliped_crusher" group="1" />\r
      <geom name="crab02_R_walking_leg_1" type="mesh" mesh="R_walking_leg_1" material="mat_R_walking_leg_1" group="1" />\r
      <geom name="crab02_R_walking_leg_2" type="mesh" mesh="R_walking_leg_2" material="mat_R_walking_leg_2" group="1" />\r
      <geom name="crab02_R_walking_leg_3" type="mesh" mesh="R_walking_leg_3" material="mat_R_walking_leg_3" group="1" />\r
      <geom name="crab02_shell_proxy" type="ellipsoid" pos="-0.00108 0 0.02772" size="0.02808 0.02988 0.01116" class="crab_contact" />\r
      <geom name="crab02_gauge_proxy_-1" type="capsule" fromto="-0.0054 0.02628 0.02304 -0.0054 0.03168 0.025272" size="0.00036" class="crab_contact" />\r
      <geom name="crab02_leg_-1_0_0" type="capsule" fromto="0.01224 0.01872 0.02052 0.04176 0.0612 0.04284" size="0.00288" class="crab_contact" />\r
      <geom name="crab02_leg_-1_0_1" type="capsule" fromto="0.04176 0.0612 0.04284 0.054 0.09504 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab02_leg_-1_1_0" type="capsule" fromto="0.00036 0.01872 0.02016 0.00648 0.0684 0.04536" size="0.00288" class="crab_contact" />\r
      <geom name="crab02_leg_-1_1_1" type="capsule" fromto="0.00648 0.0684 0.04536 -0.00576 0.1116 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab02_leg_-1_2_0" type="capsule" fromto="-0.0108 0.01656 0.02016 -0.03528 0.054 0.03996" size="0.00288" class="crab_contact" />\r
      <geom name="crab02_leg_-1_2_1" type="capsule" fromto="-0.03528 0.054 0.03996 -0.06336 0.08496 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab02_gauge_proxy_1" type="capsule" fromto="-0.0054 -0.02628 0.02304 -0.0054 -0.03168 0.025272" size="0.00036" class="crab_contact" />\r
      <geom name="crab02_leg_1_0_0" type="capsule" fromto="0.01224 -0.01872 0.02052 0.04176 -0.0612 0.04284" size="0.00288" class="crab_contact" />\r
      <geom name="crab02_leg_1_0_1" type="capsule" fromto="0.04176 -0.0612 0.04284 0.054 -0.09504 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab02_leg_1_1_0" type="capsule" fromto="0.00036 -0.01872 0.02016 0.00648 -0.0684 0.04536" size="0.00288" class="crab_contact" />\r
      <geom name="crab02_leg_1_1_1" type="capsule" fromto="0.00648 -0.0684 0.04536 -0.00576 -0.1116 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab02_leg_1_2_0" type="capsule" fromto="-0.0108 -0.01656 0.02016 -0.03528 -0.054 0.03996" size="0.00288" class="crab_contact" />\r
      <geom name="crab02_leg_1_2_1" type="capsule" fromto="-0.03528 -0.054 0.03996 -0.06336 -0.08496 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab02_dorsal_knee_stop" type="sphere" pos="0.00648 0.06876 0.050146722" size="0.00072" class="crab_contact" />\r
      <site name="crab02_tip_-1" pos="-0.0054 0.03204 0.025272" size="0.001" group="5" rgba="1 1 1 0" />\r
      <site name="crab02_tip_1" pos="-0.0054 -0.03204 0.025272" size="0.001" group="5" rgba="1 1 1 0" />\r
    </body>\r
    <body name="crab03" pos="3.9 -0.9 0.202">\r
      <freejoint name="crab03_free" />\r
      <inertial pos="0 0 0.021" mass="0.14" diaginertia="0.00026 0.00014 0.0003" />\r
      <geom name="crab03_Carapace_solid_shell" type="mesh" mesh="Carapace_solid_shell" material="mat_Carapace_solid_shell" group="2" />\r
      <geom name="crab03_Carapace_spines_and_tubercles" type="mesh" mesh="Carapace_spines_and_tubercles" material="mat_Carapace_spines_and_tubercles" group="2" />\r
      <geom name="crab03_Ventral_plates_and_tucked_P5" type="mesh" mesh="Ventral_plates_and_tucked_P5" material="mat_Ventral_plates_and_tucked_P5" group="1" />\r
      <geom name="crab03_Rostrum_mouthparts_and_antennae" type="mesh" mesh="Rostrum_mouthparts_and_antennae" material="mat_Rostrum_mouthparts_and_antennae" group="1" />\r
      <geom name="crab03_Corneas" type="mesh" mesh="Corneas" material="mat_Corneas" group="1" />\r
      <geom name="crab03_L_cheliped_cutter" type="mesh" mesh="L_cheliped_cutter" material="mat_L_cheliped_cutter" group="1" />\r
      <geom name="crab03_L_walking_leg_1" type="mesh" mesh="L_walking_leg_1" material="mat_L_walking_leg_1" group="1" />\r
      <geom name="crab03_L_walking_leg_2" type="mesh" mesh="L_walking_leg_2" material="mat_L_walking_leg_2" group="1" />\r
      <geom name="crab03_L_walking_leg_3" type="mesh" mesh="L_walking_leg_3" material="mat_L_walking_leg_3" group="1" />\r
      <geom name="crab03_R_cheliped_crusher" type="mesh" mesh="R_cheliped_crusher" material="mat_R_cheliped_crusher" group="1" />\r
      <geom name="crab03_R_walking_leg_1" type="mesh" mesh="R_walking_leg_1" material="mat_R_walking_leg_1" group="1" />\r
      <geom name="crab03_R_walking_leg_2" type="mesh" mesh="R_walking_leg_2" material="mat_R_walking_leg_2" group="1" />\r
      <geom name="crab03_R_walking_leg_3" type="mesh" mesh="R_walking_leg_3" material="mat_R_walking_leg_3" group="1" />\r
      <geom name="crab03_shell_proxy" type="ellipsoid" pos="-0.00108 0 0.02772" size="0.02808 0.02988 0.01116" class="crab_contact" />\r
      <geom name="crab03_gauge_proxy_-1" type="capsule" fromto="-0.0054 0.02628 0.02304 -0.0054 0.03168 0.025272" size="0.00036" class="crab_contact" />\r
      <geom name="crab03_leg_-1_0_0" type="capsule" fromto="0.01224 0.01872 0.02052 0.04176 0.0612 0.04284" size="0.00288" class="crab_contact" />\r
      <geom name="crab03_leg_-1_0_1" type="capsule" fromto="0.04176 0.0612 0.04284 0.054 0.09504 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab03_leg_-1_1_0" type="capsule" fromto="0.00036 0.01872 0.02016 0.00648 0.0684 0.04536" size="0.00288" class="crab_contact" />\r
      <geom name="crab03_leg_-1_1_1" type="capsule" fromto="0.00648 0.0684 0.04536 -0.00576 0.1116 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab03_leg_-1_2_0" type="capsule" fromto="-0.0108 0.01656 0.02016 -0.03528 0.054 0.03996" size="0.00288" class="crab_contact" />\r
      <geom name="crab03_leg_-1_2_1" type="capsule" fromto="-0.03528 0.054 0.03996 -0.06336 0.08496 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab03_gauge_proxy_1" type="capsule" fromto="-0.0054 -0.02628 0.02304 -0.0054 -0.03168 0.025272" size="0.00036" class="crab_contact" />\r
      <geom name="crab03_leg_1_0_0" type="capsule" fromto="0.01224 -0.01872 0.02052 0.04176 -0.0612 0.04284" size="0.00288" class="crab_contact" />\r
      <geom name="crab03_leg_1_0_1" type="capsule" fromto="0.04176 -0.0612 0.04284 0.054 -0.09504 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab03_leg_1_1_0" type="capsule" fromto="0.00036 -0.01872 0.02016 0.00648 -0.0684 0.04536" size="0.00288" class="crab_contact" />\r
      <geom name="crab03_leg_1_1_1" type="capsule" fromto="0.00648 -0.0684 0.04536 -0.00576 -0.1116 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab03_leg_1_2_0" type="capsule" fromto="-0.0108 -0.01656 0.02016 -0.03528 -0.054 0.03996" size="0.00288" class="crab_contact" />\r
      <geom name="crab03_leg_1_2_1" type="capsule" fromto="-0.03528 -0.054 0.03996 -0.06336 -0.08496 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab03_dorsal_knee_stop" type="sphere" pos="0.00648 0.06876 0.050146722" size="0.00072" class="crab_contact" />\r
      <site name="crab03_tip_-1" pos="-0.0054 0.03204 0.025272" size="0.001" group="5" rgba="1 1 1 0" />\r
      <site name="crab03_tip_1" pos="-0.0054 -0.03204 0.025272" size="0.001" group="5" rgba="1 1 1 0" />\r
    </body>\r
    <body name="crab04" pos="4.2 -0.9 0.202">\r
      <freejoint name="crab04_free" />\r
      <inertial pos="0 0 0.021" mass="0.14" diaginertia="0.00026 0.00014 0.0003" />\r
      <geom name="crab04_Carapace_solid_shell" type="mesh" mesh="Carapace_solid_shell" material="mat_Carapace_solid_shell" group="2" />\r
      <geom name="crab04_Carapace_spines_and_tubercles" type="mesh" mesh="Carapace_spines_and_tubercles" material="mat_Carapace_spines_and_tubercles" group="2" />\r
      <geom name="crab04_Ventral_plates_and_tucked_P5" type="mesh" mesh="Ventral_plates_and_tucked_P5" material="mat_Ventral_plates_and_tucked_P5" group="1" />\r
      <geom name="crab04_Rostrum_mouthparts_and_antennae" type="mesh" mesh="Rostrum_mouthparts_and_antennae" material="mat_Rostrum_mouthparts_and_antennae" group="1" />\r
      <geom name="crab04_Corneas" type="mesh" mesh="Corneas" material="mat_Corneas" group="1" />\r
      <geom name="crab04_L_cheliped_cutter" type="mesh" mesh="L_cheliped_cutter" material="mat_L_cheliped_cutter" group="1" />\r
      <geom name="crab04_L_walking_leg_1" type="mesh" mesh="L_walking_leg_1" material="mat_L_walking_leg_1" group="1" />\r
      <geom name="crab04_L_walking_leg_2" type="mesh" mesh="L_walking_leg_2" material="mat_L_walking_leg_2" group="1" />\r
      <geom name="crab04_L_walking_leg_3" type="mesh" mesh="L_walking_leg_3" material="mat_L_walking_leg_3" group="1" />\r
      <geom name="crab04_R_cheliped_crusher" type="mesh" mesh="R_cheliped_crusher" material="mat_R_cheliped_crusher" group="1" />\r
      <geom name="crab04_R_walking_leg_1" type="mesh" mesh="R_walking_leg_1" material="mat_R_walking_leg_1" group="1" />\r
      <geom name="crab04_R_walking_leg_2" type="mesh" mesh="R_walking_leg_2" material="mat_R_walking_leg_2" group="1" />\r
      <geom name="crab04_R_walking_leg_3" type="mesh" mesh="R_walking_leg_3" material="mat_R_walking_leg_3" group="1" />\r
      <geom name="crab04_shell_proxy" type="ellipsoid" pos="-0.00108 0 0.02772" size="0.02808 0.02988 0.01116" class="crab_contact" />\r
      <geom name="crab04_gauge_proxy_-1" type="capsule" fromto="-0.0054 0.02628 0.02304 -0.0054 0.03168 0.025272" size="0.00036" class="crab_contact" />\r
      <geom name="crab04_leg_-1_0_0" type="capsule" fromto="0.01224 0.01872 0.02052 0.04176 0.0612 0.04284" size="0.00288" class="crab_contact" />\r
      <geom name="crab04_leg_-1_0_1" type="capsule" fromto="0.04176 0.0612 0.04284 0.054 0.09504 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab04_leg_-1_1_0" type="capsule" fromto="0.00036 0.01872 0.02016 0.00648 0.0684 0.04536" size="0.00288" class="crab_contact" />\r
      <geom name="crab04_leg_-1_1_1" type="capsule" fromto="0.00648 0.0684 0.04536 -0.00576 0.1116 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab04_leg_-1_2_0" type="capsule" fromto="-0.0108 0.01656 0.02016 -0.03528 0.054 0.03996" size="0.00288" class="crab_contact" />\r
      <geom name="crab04_leg_-1_2_1" type="capsule" fromto="-0.03528 0.054 0.03996 -0.06336 0.08496 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab04_gauge_proxy_1" type="capsule" fromto="-0.0054 -0.02628 0.02304 -0.0054 -0.03168 0.025272" size="0.00036" class="crab_contact" />\r
      <geom name="crab04_leg_1_0_0" type="capsule" fromto="0.01224 -0.01872 0.02052 0.04176 -0.0612 0.04284" size="0.00288" class="crab_contact" />\r
      <geom name="crab04_leg_1_0_1" type="capsule" fromto="0.04176 -0.0612 0.04284 0.054 -0.09504 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab04_leg_1_1_0" type="capsule" fromto="0.00036 -0.01872 0.02016 0.00648 -0.0684 0.04536" size="0.00288" class="crab_contact" />\r
      <geom name="crab04_leg_1_1_1" type="capsule" fromto="0.00648 -0.0684 0.04536 -0.00576 -0.1116 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab04_leg_1_2_0" type="capsule" fromto="-0.0108 -0.01656 0.02016 -0.03528 -0.054 0.03996" size="0.00288" class="crab_contact" />\r
      <geom name="crab04_leg_1_2_1" type="capsule" fromto="-0.03528 -0.054 0.03996 -0.06336 -0.08496 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab04_dorsal_knee_stop" type="sphere" pos="0.00648 0.06876 0.050146722" size="0.00072" class="crab_contact" />\r
      <site name="crab04_tip_-1" pos="-0.0054 0.03204 0.025272" size="0.001" group="5" rgba="1 1 1 0" />\r
      <site name="crab04_tip_1" pos="-0.0054 -0.03204 0.025272" size="0.001" group="5" rgba="1 1 1 0" />\r
    </body>\r
    <body name="crab05" pos="4.5 -0.9 0.202">\r
      <freejoint name="crab05_free" />\r
      <inertial pos="0 0 0.021" mass="0.14" diaginertia="0.00026 0.00014 0.0003" />\r
      <geom name="crab05_Carapace_solid_shell" type="mesh" mesh="Carapace_solid_shell" material="mat_Carapace_solid_shell" group="2" />\r
      <geom name="crab05_Carapace_spines_and_tubercles" type="mesh" mesh="Carapace_spines_and_tubercles" material="mat_Carapace_spines_and_tubercles" group="2" />\r
      <geom name="crab05_Ventral_plates_and_tucked_P5" type="mesh" mesh="Ventral_plates_and_tucked_P5" material="mat_Ventral_plates_and_tucked_P5" group="1" />\r
      <geom name="crab05_Rostrum_mouthparts_and_antennae" type="mesh" mesh="Rostrum_mouthparts_and_antennae" material="mat_Rostrum_mouthparts_and_antennae" group="1" />\r
      <geom name="crab05_Corneas" type="mesh" mesh="Corneas" material="mat_Corneas" group="1" />\r
      <geom name="crab05_L_cheliped_cutter" type="mesh" mesh="L_cheliped_cutter" material="mat_L_cheliped_cutter" group="1" />\r
      <geom name="crab05_L_walking_leg_1" type="mesh" mesh="L_walking_leg_1" material="mat_L_walking_leg_1" group="1" />\r
      <geom name="crab05_L_walking_leg_2" type="mesh" mesh="L_walking_leg_2" material="mat_L_walking_leg_2" group="1" />\r
      <geom name="crab05_L_walking_leg_3" type="mesh" mesh="L_walking_leg_3" material="mat_L_walking_leg_3" group="1" />\r
      <geom name="crab05_R_cheliped_crusher" type="mesh" mesh="R_cheliped_crusher" material="mat_R_cheliped_crusher" group="1" />\r
      <geom name="crab05_R_walking_leg_1" type="mesh" mesh="R_walking_leg_1" material="mat_R_walking_leg_1" group="1" />\r
      <geom name="crab05_R_walking_leg_2" type="mesh" mesh="R_walking_leg_2" material="mat_R_walking_leg_2" group="1" />\r
      <geom name="crab05_R_walking_leg_3" type="mesh" mesh="R_walking_leg_3" material="mat_R_walking_leg_3" group="1" />\r
      <geom name="crab05_shell_proxy" type="ellipsoid" pos="-0.00108 0 0.02772" size="0.02808 0.02988 0.01116" class="crab_contact" />\r
      <geom name="crab05_gauge_proxy_-1" type="capsule" fromto="-0.0054 0.02628 0.02304 -0.0054 0.03168 0.025272" size="0.00036" class="crab_contact" />\r
      <geom name="crab05_leg_-1_0_0" type="capsule" fromto="0.01224 0.01872 0.02052 0.04176 0.0612 0.04284" size="0.00288" class="crab_contact" />\r
      <geom name="crab05_leg_-1_0_1" type="capsule" fromto="0.04176 0.0612 0.04284 0.054 0.09504 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab05_leg_-1_1_0" type="capsule" fromto="0.00036 0.01872 0.02016 0.00648 0.0684 0.04536" size="0.00288" class="crab_contact" />\r
      <geom name="crab05_leg_-1_1_1" type="capsule" fromto="0.00648 0.0684 0.04536 -0.00576 0.1116 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab05_leg_-1_2_0" type="capsule" fromto="-0.0108 0.01656 0.02016 -0.03528 0.054 0.03996" size="0.00288" class="crab_contact" />\r
      <geom name="crab05_leg_-1_2_1" type="capsule" fromto="-0.03528 0.054 0.03996 -0.06336 0.08496 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab05_gauge_proxy_1" type="capsule" fromto="-0.0054 -0.02628 0.02304 -0.0054 -0.03168 0.025272" size="0.00036" class="crab_contact" />\r
      <geom name="crab05_leg_1_0_0" type="capsule" fromto="0.01224 -0.01872 0.02052 0.04176 -0.0612 0.04284" size="0.00288" class="crab_contact" />\r
      <geom name="crab05_leg_1_0_1" type="capsule" fromto="0.04176 -0.0612 0.04284 0.054 -0.09504 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab05_leg_1_1_0" type="capsule" fromto="0.00036 -0.01872 0.02016 0.00648 -0.0684 0.04536" size="0.00288" class="crab_contact" />\r
      <geom name="crab05_leg_1_1_1" type="capsule" fromto="0.00648 -0.0684 0.04536 -0.00576 -0.1116 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab05_leg_1_2_0" type="capsule" fromto="-0.0108 -0.01656 0.02016 -0.03528 -0.054 0.03996" size="0.00288" class="crab_contact" />\r
      <geom name="crab05_leg_1_2_1" type="capsule" fromto="-0.03528 -0.054 0.03996 -0.06336 -0.08496 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab05_dorsal_knee_stop" type="sphere" pos="0.00648 0.06876 0.050146722" size="0.00072" class="crab_contact" />\r
      <site name="crab05_tip_-1" pos="-0.0054 0.03204 0.025272" size="0.001" group="5" rgba="1 1 1 0" />\r
      <site name="crab05_tip_1" pos="-0.0054 -0.03204 0.025272" size="0.001" group="5" rgba="1 1 1 0" />\r
    </body>\r
    <body name="crab06" pos="4.8 -0.9 0.202">\r
      <freejoint name="crab06_free" />\r
      <inertial pos="0 0 0.021" mass="0.14" diaginertia="0.00026 0.00014 0.0003" />\r
      <geom name="crab06_Carapace_solid_shell" type="mesh" mesh="Carapace_solid_shell" material="mat_Carapace_solid_shell" group="2" />\r
      <geom name="crab06_Carapace_spines_and_tubercles" type="mesh" mesh="Carapace_spines_and_tubercles" material="mat_Carapace_spines_and_tubercles" group="2" />\r
      <geom name="crab06_Ventral_plates_and_tucked_P5" type="mesh" mesh="Ventral_plates_and_tucked_P5" material="mat_Ventral_plates_and_tucked_P5" group="1" />\r
      <geom name="crab06_Rostrum_mouthparts_and_antennae" type="mesh" mesh="Rostrum_mouthparts_and_antennae" material="mat_Rostrum_mouthparts_and_antennae" group="1" />\r
      <geom name="crab06_Corneas" type="mesh" mesh="Corneas" material="mat_Corneas" group="1" />\r
      <geom name="crab06_L_cheliped_cutter" type="mesh" mesh="L_cheliped_cutter" material="mat_L_cheliped_cutter" group="1" />\r
      <geom name="crab06_L_walking_leg_1" type="mesh" mesh="L_walking_leg_1" material="mat_L_walking_leg_1" group="1" />\r
      <geom name="crab06_L_walking_leg_2" type="mesh" mesh="L_walking_leg_2" material="mat_L_walking_leg_2" group="1" />\r
      <geom name="crab06_L_walking_leg_3" type="mesh" mesh="L_walking_leg_3" material="mat_L_walking_leg_3" group="1" />\r
      <geom name="crab06_R_cheliped_crusher" type="mesh" mesh="R_cheliped_crusher" material="mat_R_cheliped_crusher" group="1" />\r
      <geom name="crab06_R_walking_leg_1" type="mesh" mesh="R_walking_leg_1" material="mat_R_walking_leg_1" group="1" />\r
      <geom name="crab06_R_walking_leg_2" type="mesh" mesh="R_walking_leg_2" material="mat_R_walking_leg_2" group="1" />\r
      <geom name="crab06_R_walking_leg_3" type="mesh" mesh="R_walking_leg_3" material="mat_R_walking_leg_3" group="1" />\r
      <geom name="crab06_shell_proxy" type="ellipsoid" pos="-0.00108 0 0.02772" size="0.02808 0.02988 0.01116" class="crab_contact" />\r
      <geom name="crab06_gauge_proxy_-1" type="capsule" fromto="-0.0054 0.02628 0.02304 -0.0054 0.03168 0.025272" size="0.00036" class="crab_contact" />\r
      <geom name="crab06_leg_-1_0_0" type="capsule" fromto="0.01224 0.01872 0.02052 0.04176 0.0612 0.04284" size="0.00288" class="crab_contact" />\r
      <geom name="crab06_leg_-1_0_1" type="capsule" fromto="0.04176 0.0612 0.04284 0.054 0.09504 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab06_leg_-1_1_0" type="capsule" fromto="0.00036 0.01872 0.02016 0.00648 0.0684 0.04536" size="0.00288" class="crab_contact" />\r
      <geom name="crab06_leg_-1_1_1" type="capsule" fromto="0.00648 0.0684 0.04536 -0.00576 0.1116 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab06_leg_-1_2_0" type="capsule" fromto="-0.0108 0.01656 0.02016 -0.03528 0.054 0.03996" size="0.00288" class="crab_contact" />\r
      <geom name="crab06_leg_-1_2_1" type="capsule" fromto="-0.03528 0.054 0.03996 -0.06336 0.08496 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab06_gauge_proxy_1" type="capsule" fromto="-0.0054 -0.02628 0.02304 -0.0054 -0.03168 0.025272" size="0.00036" class="crab_contact" />\r
      <geom name="crab06_leg_1_0_0" type="capsule" fromto="0.01224 -0.01872 0.02052 0.04176 -0.0612 0.04284" size="0.00288" class="crab_contact" />\r
      <geom name="crab06_leg_1_0_1" type="capsule" fromto="0.04176 -0.0612 0.04284 0.054 -0.09504 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab06_leg_1_1_0" type="capsule" fromto="0.00036 -0.01872 0.02016 0.00648 -0.0684 0.04536" size="0.00288" class="crab_contact" />\r
      <geom name="crab06_leg_1_1_1" type="capsule" fromto="0.00648 -0.0684 0.04536 -0.00576 -0.1116 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab06_leg_1_2_0" type="capsule" fromto="-0.0108 -0.01656 0.02016 -0.03528 -0.054 0.03996" size="0.00288" class="crab_contact" />\r
      <geom name="crab06_leg_1_2_1" type="capsule" fromto="-0.03528 -0.054 0.03996 -0.06336 -0.08496 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab06_dorsal_knee_stop" type="sphere" pos="0.00648 0.06876 0.050146722" size="0.00072" class="crab_contact" />\r
      <site name="crab06_tip_-1" pos="-0.0054 0.03204 0.025272" size="0.001" group="5" rgba="1 1 1 0" />\r
      <site name="crab06_tip_1" pos="-0.0054 -0.03204 0.025272" size="0.001" group="5" rgba="1 1 1 0" />\r
    </body>\r
    <body name="crab07" pos="5.1 -0.9 0.202">\r
      <freejoint name="crab07_free" />\r
      <inertial pos="0 0 0.021" mass="0.14" diaginertia="0.00026 0.00014 0.0003" />\r
      <geom name="crab07_Carapace_solid_shell" type="mesh" mesh="Carapace_solid_shell" material="mat_Carapace_solid_shell" group="2" />\r
      <geom name="crab07_Carapace_spines_and_tubercles" type="mesh" mesh="Carapace_spines_and_tubercles" material="mat_Carapace_spines_and_tubercles" group="2" />\r
      <geom name="crab07_Ventral_plates_and_tucked_P5" type="mesh" mesh="Ventral_plates_and_tucked_P5" material="mat_Ventral_plates_and_tucked_P5" group="1" />\r
      <geom name="crab07_Rostrum_mouthparts_and_antennae" type="mesh" mesh="Rostrum_mouthparts_and_antennae" material="mat_Rostrum_mouthparts_and_antennae" group="1" />\r
      <geom name="crab07_Corneas" type="mesh" mesh="Corneas" material="mat_Corneas" group="1" />\r
      <geom name="crab07_L_cheliped_cutter" type="mesh" mesh="L_cheliped_cutter" material="mat_L_cheliped_cutter" group="1" />\r
      <geom name="crab07_L_walking_leg_1" type="mesh" mesh="L_walking_leg_1" material="mat_L_walking_leg_1" group="1" />\r
      <geom name="crab07_L_walking_leg_2" type="mesh" mesh="L_walking_leg_2" material="mat_L_walking_leg_2" group="1" />\r
      <geom name="crab07_L_walking_leg_3" type="mesh" mesh="L_walking_leg_3" material="mat_L_walking_leg_3" group="1" />\r
      <geom name="crab07_R_cheliped_crusher" type="mesh" mesh="R_cheliped_crusher" material="mat_R_cheliped_crusher" group="1" />\r
      <geom name="crab07_R_walking_leg_1" type="mesh" mesh="R_walking_leg_1" material="mat_R_walking_leg_1" group="1" />\r
      <geom name="crab07_R_walking_leg_2" type="mesh" mesh="R_walking_leg_2" material="mat_R_walking_leg_2" group="1" />\r
      <geom name="crab07_R_walking_leg_3" type="mesh" mesh="R_walking_leg_3" material="mat_R_walking_leg_3" group="1" />\r
      <geom name="crab07_shell_proxy" type="ellipsoid" pos="-0.00108 0 0.02772" size="0.02808 0.02988 0.01116" class="crab_contact" />\r
      <geom name="crab07_gauge_proxy_-1" type="capsule" fromto="-0.0054 0.02628 0.02304 -0.0054 0.03168 0.025272" size="0.00036" class="crab_contact" />\r
      <geom name="crab07_leg_-1_0_0" type="capsule" fromto="0.01224 0.01872 0.02052 0.04176 0.0612 0.04284" size="0.00288" class="crab_contact" />\r
      <geom name="crab07_leg_-1_0_1" type="capsule" fromto="0.04176 0.0612 0.04284 0.054 0.09504 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab07_leg_-1_1_0" type="capsule" fromto="0.00036 0.01872 0.02016 0.00648 0.0684 0.04536" size="0.00288" class="crab_contact" />\r
      <geom name="crab07_leg_-1_1_1" type="capsule" fromto="0.00648 0.0684 0.04536 -0.00576 0.1116 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab07_leg_-1_2_0" type="capsule" fromto="-0.0108 0.01656 0.02016 -0.03528 0.054 0.03996" size="0.00288" class="crab_contact" />\r
      <geom name="crab07_leg_-1_2_1" type="capsule" fromto="-0.03528 0.054 0.03996 -0.06336 0.08496 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab07_gauge_proxy_1" type="capsule" fromto="-0.0054 -0.02628 0.02304 -0.0054 -0.03168 0.025272" size="0.00036" class="crab_contact" />\r
      <geom name="crab07_leg_1_0_0" type="capsule" fromto="0.01224 -0.01872 0.02052 0.04176 -0.0612 0.04284" size="0.00288" class="crab_contact" />\r
      <geom name="crab07_leg_1_0_1" type="capsule" fromto="0.04176 -0.0612 0.04284 0.054 -0.09504 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab07_leg_1_1_0" type="capsule" fromto="0.00036 -0.01872 0.02016 0.00648 -0.0684 0.04536" size="0.00288" class="crab_contact" />\r
      <geom name="crab07_leg_1_1_1" type="capsule" fromto="0.00648 -0.0684 0.04536 -0.00576 -0.1116 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab07_leg_1_2_0" type="capsule" fromto="-0.0108 -0.01656 0.02016 -0.03528 -0.054 0.03996" size="0.00288" class="crab_contact" />\r
      <geom name="crab07_leg_1_2_1" type="capsule" fromto="-0.03528 -0.054 0.03996 -0.06336 -0.08496 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab07_dorsal_knee_stop" type="sphere" pos="0.00648 0.06876 0.050146722" size="0.00072" class="crab_contact" />\r
      <site name="crab07_tip_-1" pos="-0.0054 0.03204 0.025272" size="0.001" group="5" rgba="1 1 1 0" />\r
      <site name="crab07_tip_1" pos="-0.0054 -0.03204 0.025272" size="0.001" group="5" rgba="1 1 1 0" />\r
    </body>\r
    <body name="crab08" pos="5.4 -0.9 0.202">\r
      <freejoint name="crab08_free" />\r
      <inertial pos="0 0 0.021" mass="0.14" diaginertia="0.00026 0.00014 0.0003" />\r
      <geom name="crab08_Carapace_solid_shell" type="mesh" mesh="Carapace_solid_shell" material="mat_Carapace_solid_shell" group="2" />\r
      <geom name="crab08_Carapace_spines_and_tubercles" type="mesh" mesh="Carapace_spines_and_tubercles" material="mat_Carapace_spines_and_tubercles" group="2" />\r
      <geom name="crab08_Ventral_plates_and_tucked_P5" type="mesh" mesh="Ventral_plates_and_tucked_P5" material="mat_Ventral_plates_and_tucked_P5" group="1" />\r
      <geom name="crab08_Rostrum_mouthparts_and_antennae" type="mesh" mesh="Rostrum_mouthparts_and_antennae" material="mat_Rostrum_mouthparts_and_antennae" group="1" />\r
      <geom name="crab08_Corneas" type="mesh" mesh="Corneas" material="mat_Corneas" group="1" />\r
      <geom name="crab08_L_cheliped_cutter" type="mesh" mesh="L_cheliped_cutter" material="mat_L_cheliped_cutter" group="1" />\r
      <geom name="crab08_L_walking_leg_1" type="mesh" mesh="L_walking_leg_1" material="mat_L_walking_leg_1" group="1" />\r
      <geom name="crab08_L_walking_leg_2" type="mesh" mesh="L_walking_leg_2" material="mat_L_walking_leg_2" group="1" />\r
      <geom name="crab08_L_walking_leg_3" type="mesh" mesh="L_walking_leg_3" material="mat_L_walking_leg_3" group="1" />\r
      <geom name="crab08_R_cheliped_crusher" type="mesh" mesh="R_cheliped_crusher" material="mat_R_cheliped_crusher" group="1" />\r
      <geom name="crab08_R_walking_leg_1" type="mesh" mesh="R_walking_leg_1" material="mat_R_walking_leg_1" group="1" />\r
      <geom name="crab08_R_walking_leg_2" type="mesh" mesh="R_walking_leg_2" material="mat_R_walking_leg_2" group="1" />\r
      <geom name="crab08_R_walking_leg_3" type="mesh" mesh="R_walking_leg_3" material="mat_R_walking_leg_3" group="1" />\r
      <geom name="crab08_shell_proxy" type="ellipsoid" pos="-0.00108 0 0.02772" size="0.02808 0.02988 0.01116" class="crab_contact" />\r
      <geom name="crab08_gauge_proxy_-1" type="capsule" fromto="-0.0054 0.02628 0.02304 -0.0054 0.03168 0.025272" size="0.00036" class="crab_contact" />\r
      <geom name="crab08_leg_-1_0_0" type="capsule" fromto="0.01224 0.01872 0.02052 0.04176 0.0612 0.04284" size="0.00288" class="crab_contact" />\r
      <geom name="crab08_leg_-1_0_1" type="capsule" fromto="0.04176 0.0612 0.04284 0.054 0.09504 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab08_leg_-1_1_0" type="capsule" fromto="0.00036 0.01872 0.02016 0.00648 0.0684 0.04536" size="0.00288" class="crab_contact" />\r
      <geom name="crab08_leg_-1_1_1" type="capsule" fromto="0.00648 0.0684 0.04536 -0.00576 0.1116 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab08_leg_-1_2_0" type="capsule" fromto="-0.0108 0.01656 0.02016 -0.03528 0.054 0.03996" size="0.00288" class="crab_contact" />\r
      <geom name="crab08_leg_-1_2_1" type="capsule" fromto="-0.03528 0.054 0.03996 -0.06336 0.08496 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab08_gauge_proxy_1" type="capsule" fromto="-0.0054 -0.02628 0.02304 -0.0054 -0.03168 0.025272" size="0.00036" class="crab_contact" />\r
      <geom name="crab08_leg_1_0_0" type="capsule" fromto="0.01224 -0.01872 0.02052 0.04176 -0.0612 0.04284" size="0.00288" class="crab_contact" />\r
      <geom name="crab08_leg_1_0_1" type="capsule" fromto="0.04176 -0.0612 0.04284 0.054 -0.09504 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab08_leg_1_1_0" type="capsule" fromto="0.00036 -0.01872 0.02016 0.00648 -0.0684 0.04536" size="0.00288" class="crab_contact" />\r
      <geom name="crab08_leg_1_1_1" type="capsule" fromto="0.00648 -0.0684 0.04536 -0.00576 -0.1116 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab08_leg_1_2_0" type="capsule" fromto="-0.0108 -0.01656 0.02016 -0.03528 -0.054 0.03996" size="0.00288" class="crab_contact" />\r
      <geom name="crab08_leg_1_2_1" type="capsule" fromto="-0.03528 -0.054 0.03996 -0.06336 -0.08496 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab08_dorsal_knee_stop" type="sphere" pos="0.00648 0.06876 0.050146722" size="0.00072" class="crab_contact" />\r
      <site name="crab08_tip_-1" pos="-0.0054 0.03204 0.025272" size="0.001" group="5" rgba="1 1 1 0" />\r
      <site name="crab08_tip_1" pos="-0.0054 -0.03204 0.025272" size="0.001" group="5" rgba="1 1 1 0" />\r
    </body>\r
    <body name="crab09" pos="5.7 -0.9 0.202">\r
      <freejoint name="crab09_free" />\r
      <inertial pos="0 0 0.021" mass="0.14" diaginertia="0.00026 0.00014 0.0003" />\r
      <geom name="crab09_Carapace_solid_shell" type="mesh" mesh="Carapace_solid_shell" material="mat_Carapace_solid_shell" group="2" />\r
      <geom name="crab09_Carapace_spines_and_tubercles" type="mesh" mesh="Carapace_spines_and_tubercles" material="mat_Carapace_spines_and_tubercles" group="2" />\r
      <geom name="crab09_Ventral_plates_and_tucked_P5" type="mesh" mesh="Ventral_plates_and_tucked_P5" material="mat_Ventral_plates_and_tucked_P5" group="1" />\r
      <geom name="crab09_Rostrum_mouthparts_and_antennae" type="mesh" mesh="Rostrum_mouthparts_and_antennae" material="mat_Rostrum_mouthparts_and_antennae" group="1" />\r
      <geom name="crab09_Corneas" type="mesh" mesh="Corneas" material="mat_Corneas" group="1" />\r
      <geom name="crab09_L_cheliped_cutter" type="mesh" mesh="L_cheliped_cutter" material="mat_L_cheliped_cutter" group="1" />\r
      <geom name="crab09_L_walking_leg_1" type="mesh" mesh="L_walking_leg_1" material="mat_L_walking_leg_1" group="1" />\r
      <geom name="crab09_L_walking_leg_2" type="mesh" mesh="L_walking_leg_2" material="mat_L_walking_leg_2" group="1" />\r
      <geom name="crab09_L_walking_leg_3" type="mesh" mesh="L_walking_leg_3" material="mat_L_walking_leg_3" group="1" />\r
      <geom name="crab09_R_cheliped_crusher" type="mesh" mesh="R_cheliped_crusher" material="mat_R_cheliped_crusher" group="1" />\r
      <geom name="crab09_R_walking_leg_1" type="mesh" mesh="R_walking_leg_1" material="mat_R_walking_leg_1" group="1" />\r
      <geom name="crab09_R_walking_leg_2" type="mesh" mesh="R_walking_leg_2" material="mat_R_walking_leg_2" group="1" />\r
      <geom name="crab09_R_walking_leg_3" type="mesh" mesh="R_walking_leg_3" material="mat_R_walking_leg_3" group="1" />\r
      <geom name="crab09_shell_proxy" type="ellipsoid" pos="-0.00108 0 0.02772" size="0.02808 0.02988 0.01116" class="crab_contact" />\r
      <geom name="crab09_gauge_proxy_-1" type="capsule" fromto="-0.0054 0.02628 0.02304 -0.0054 0.03168 0.025272" size="0.00036" class="crab_contact" />\r
      <geom name="crab09_leg_-1_0_0" type="capsule" fromto="0.01224 0.01872 0.02052 0.04176 0.0612 0.04284" size="0.00288" class="crab_contact" />\r
      <geom name="crab09_leg_-1_0_1" type="capsule" fromto="0.04176 0.0612 0.04284 0.054 0.09504 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab09_leg_-1_1_0" type="capsule" fromto="0.00036 0.01872 0.02016 0.00648 0.0684 0.04536" size="0.00288" class="crab_contact" />\r
      <geom name="crab09_leg_-1_1_1" type="capsule" fromto="0.00648 0.0684 0.04536 -0.00576 0.1116 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab09_leg_-1_2_0" type="capsule" fromto="-0.0108 0.01656 0.02016 -0.03528 0.054 0.03996" size="0.00288" class="crab_contact" />\r
      <geom name="crab09_leg_-1_2_1" type="capsule" fromto="-0.03528 0.054 0.03996 -0.06336 0.08496 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab09_gauge_proxy_1" type="capsule" fromto="-0.0054 -0.02628 0.02304 -0.0054 -0.03168 0.025272" size="0.00036" class="crab_contact" />\r
      <geom name="crab09_leg_1_0_0" type="capsule" fromto="0.01224 -0.01872 0.02052 0.04176 -0.0612 0.04284" size="0.00288" class="crab_contact" />\r
      <geom name="crab09_leg_1_0_1" type="capsule" fromto="0.04176 -0.0612 0.04284 0.054 -0.09504 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab09_leg_1_1_0" type="capsule" fromto="0.00036 -0.01872 0.02016 0.00648 -0.0684 0.04536" size="0.00288" class="crab_contact" />\r
      <geom name="crab09_leg_1_1_1" type="capsule" fromto="0.00648 -0.0684 0.04536 -0.00576 -0.1116 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab09_leg_1_2_0" type="capsule" fromto="-0.0108 -0.01656 0.02016 -0.03528 -0.054 0.03996" size="0.00288" class="crab_contact" />\r
      <geom name="crab09_leg_1_2_1" type="capsule" fromto="-0.03528 -0.054 0.03996 -0.06336 -0.08496 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab09_dorsal_knee_stop" type="sphere" pos="0.00648 0.06876 0.050146722" size="0.00072" class="crab_contact" />\r
      <site name="crab09_tip_-1" pos="-0.0054 0.03204 0.025272" size="0.001" group="5" rgba="1 1 1 0" />\r
      <site name="crab09_tip_1" pos="-0.0054 -0.03204 0.025272" size="0.001" group="5" rgba="1 1 1 0" />\r
    </body>\r
    <body name="crab10" pos="6 -0.9 0.202">\r
      <freejoint name="crab10_free" />\r
      <inertial pos="0 0 0.021" mass="0.14" diaginertia="0.00026 0.00014 0.0003" />\r
      <geom name="crab10_Carapace_solid_shell" type="mesh" mesh="Carapace_solid_shell" material="mat_Carapace_solid_shell" group="2" />\r
      <geom name="crab10_Carapace_spines_and_tubercles" type="mesh" mesh="Carapace_spines_and_tubercles" material="mat_Carapace_spines_and_tubercles" group="2" />\r
      <geom name="crab10_Ventral_plates_and_tucked_P5" type="mesh" mesh="Ventral_plates_and_tucked_P5" material="mat_Ventral_plates_and_tucked_P5" group="1" />\r
      <geom name="crab10_Rostrum_mouthparts_and_antennae" type="mesh" mesh="Rostrum_mouthparts_and_antennae" material="mat_Rostrum_mouthparts_and_antennae" group="1" />\r
      <geom name="crab10_Corneas" type="mesh" mesh="Corneas" material="mat_Corneas" group="1" />\r
      <geom name="crab10_L_cheliped_cutter" type="mesh" mesh="L_cheliped_cutter" material="mat_L_cheliped_cutter" group="1" />\r
      <geom name="crab10_L_walking_leg_1" type="mesh" mesh="L_walking_leg_1" material="mat_L_walking_leg_1" group="1" />\r
      <geom name="crab10_L_walking_leg_2" type="mesh" mesh="L_walking_leg_2" material="mat_L_walking_leg_2" group="1" />\r
      <geom name="crab10_L_walking_leg_3" type="mesh" mesh="L_walking_leg_3" material="mat_L_walking_leg_3" group="1" />\r
      <geom name="crab10_R_cheliped_crusher" type="mesh" mesh="R_cheliped_crusher" material="mat_R_cheliped_crusher" group="1" />\r
      <geom name="crab10_R_walking_leg_1" type="mesh" mesh="R_walking_leg_1" material="mat_R_walking_leg_1" group="1" />\r
      <geom name="crab10_R_walking_leg_2" type="mesh" mesh="R_walking_leg_2" material="mat_R_walking_leg_2" group="1" />\r
      <geom name="crab10_R_walking_leg_3" type="mesh" mesh="R_walking_leg_3" material="mat_R_walking_leg_3" group="1" />\r
      <geom name="crab10_shell_proxy" type="ellipsoid" pos="-0.00108 0 0.02772" size="0.02808 0.02988 0.01116" class="crab_contact" />\r
      <geom name="crab10_gauge_proxy_-1" type="capsule" fromto="-0.0054 0.02628 0.02304 -0.0054 0.03168 0.025272" size="0.00036" class="crab_contact" />\r
      <geom name="crab10_leg_-1_0_0" type="capsule" fromto="0.01224 0.01872 0.02052 0.04176 0.0612 0.04284" size="0.00288" class="crab_contact" />\r
      <geom name="crab10_leg_-1_0_1" type="capsule" fromto="0.04176 0.0612 0.04284 0.054 0.09504 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab10_leg_-1_1_0" type="capsule" fromto="0.00036 0.01872 0.02016 0.00648 0.0684 0.04536" size="0.00288" class="crab_contact" />\r
      <geom name="crab10_leg_-1_1_1" type="capsule" fromto="0.00648 0.0684 0.04536 -0.00576 0.1116 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab10_leg_-1_2_0" type="capsule" fromto="-0.0108 0.01656 0.02016 -0.03528 0.054 0.03996" size="0.00288" class="crab_contact" />\r
      <geom name="crab10_leg_-1_2_1" type="capsule" fromto="-0.03528 0.054 0.03996 -0.06336 0.08496 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab10_gauge_proxy_1" type="capsule" fromto="-0.0054 -0.02628 0.02304 -0.0054 -0.03168 0.025272" size="0.00036" class="crab_contact" />\r
      <geom name="crab10_leg_1_0_0" type="capsule" fromto="0.01224 -0.01872 0.02052 0.04176 -0.0612 0.04284" size="0.00288" class="crab_contact" />\r
      <geom name="crab10_leg_1_0_1" type="capsule" fromto="0.04176 -0.0612 0.04284 0.054 -0.09504 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab10_leg_1_1_0" type="capsule" fromto="0.00036 -0.01872 0.02016 0.00648 -0.0684 0.04536" size="0.00288" class="crab_contact" />\r
      <geom name="crab10_leg_1_1_1" type="capsule" fromto="0.00648 -0.0684 0.04536 -0.00576 -0.1116 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab10_leg_1_2_0" type="capsule" fromto="-0.0108 -0.01656 0.02016 -0.03528 -0.054 0.03996" size="0.00288" class="crab_contact" />\r
      <geom name="crab10_leg_1_2_1" type="capsule" fromto="-0.03528 -0.054 0.03996 -0.06336 -0.08496 0.000828" size="0.000828" class="crab_contact" />\r
      <geom name="crab10_dorsal_knee_stop" type="sphere" pos="0.00648 0.06876 0.050146722" size="0.00072" class="crab_contact" />\r
      <site name="crab10_tip_-1" pos="-0.0054 0.03204 0.025272" size="0.001" group="5" rgba="1 1 1 0" />\r
      <site name="crab10_tip_1" pos="-0.0054 -0.03204 0.025272" size="0.001" group="5" rgba="1 1 1 0" />\r
    </body>\r
  <body name="r1_base" pos="-.91 -.15 .60" childclass="so101" euler="0 0 3.141592653589793">\r
      <inertial pos="0.0137179 -5.19711e-05 0.0334843" mass="0.147" fullinertia="0.000114686 0.000136117 0.000130364 -4.59787e-07 4.97151e-06 9.75275e-08" />\r
\r
      <geom type="mesh" class="visual" pos="-0.006365 -9.9e-05 -0.0024" quat="1 1 1 1" mesh="base_motor_holder_so101_v1" material="base_motor_holder_so101_v1_material" />\r
\r
      <geom type="mesh" class="visual" pos="-0.006365 0 -0.0024" quat="1 1 1 1" mesh="base_so101_v2" material="base_so101_v2_material" />\r
\r
      <geom type="mesh" class="visual" pos="0.0263353 0 0.0437" quat="1 0 0 0" mesh="sts3215_03a_v1" material="sts3215_03a_v1_material" />\r
\r
      <geom type="mesh" class="visual" pos="-0.0309827 -0.000199 0.0474" quat="1 1 1 1" mesh="waveshare_mounting_plate_so101_v2" material="waveshare_mounting_plate_so101_v2_material" />\r
\r
      <site group="3" name="r1_baseframe" pos="0 0 0" quat="1 0 0 0" />\r
\r
      <body name="r1_shoulder" pos="0.0388353 0 0.0624" quat="0 0 -1 0">\r
\r
        <joint axis="0 0 1" name="r1_shoulder_pan" type="hinge" range="-1.91986 1.91986" class="sts3215" />\r
        <inertial pos="-0.0307604 -1.7e-05 -0.0252713" mass="0.100006" fullinertia="8.3759e-05 8.10403e-05 2.39783e-05 7.55525e-08 -1.16342e-06 1.54663e-07" />\r
\r
        <geom type="mesh" class="visual" pos="-0.030399 0.000422 -0.0417" quat="1 1 1 -1" mesh="sts3215_03a_v1" material="sts3215_03a_v1_material" />\r
        <geom type="mesh" class="visual" pos="-0.067599 -0.0001778 0.01585" quat="1 1 -1 1" mesh="motor_holder_so101_base_v1" material="motor_holder_so101_base_v1_material" />\r
        <geom type="mesh" class="visual" pos="0.012201 2.2e-05 0.0464" quat="1 -1 0 0" mesh="rotation_pitch_so101_v1" material="rotation_pitch_so101_v1_material" />\r
\r
        <body name="r1_upper_arm" pos="-0.0303992 -0.0182778 -0.0542" quat="1 -1 -1 -1">\r
\r
          <joint axis="0 0 1" name="r1_shoulder_lift" type="hinge" range="-1.7453293 1.7453293" class="sts3215" />\r
          <inertial pos="-0.089847 -0.008382 0.018409" mass="0.103" fullinertia="4.08002e-05 0.000147318 0.000142487 -1.97819e-05 -4.03016e-08 8.97326e-09" />\r
\r
          <geom type="mesh" class="visual" pos="-0.11257 -0.0155 0.0187" quat="0 -1 1 0" mesh="sts3215_03a_v1" material="sts3215_03a_v1_material" />\r
          <geom type="mesh" class="visual" pos="-0.065085 0.012 0.0182" quat="0 1 0 0" mesh="upper_arm_so101_v1" material="upper_arm_so101_v1_material" />\r
          <body name="r1_lower_arm" pos="-0.11257 -0.028 0" quat="1 0 0 1">\r
\r
\r
            <joint axis="0 0 1" name="r1_elbow_flex" type="hinge" range="-1.69 1.69" class="sts3215" />\r
            <inertial pos="-0.098070 0.0032438 0.018283" mass="0.104" fullinertia="2.87438e-05 0.000159844 0.00014529 7.41152e-06 1.26409e-06 -4.90188e-08" />\r
\r
            <geom type="mesh" class="visual" pos="-0.06485 -0.032 0.0182" quat="0 1 0 0" mesh="under_arm_so101_v1" material="under_arm_so101_v1_material" />\r
            <geom type="mesh" class="visual" pos="-0.06485 -0.032 0.018" quat="0 -1 0 0" mesh="motor_holder_so101_wrist_v1" material="motor_holder_so101_wrist_v1_material" />\r
            <geom type="mesh" class="visual" pos="-0.1224 0.0052 0.0187" quat="0 0 1 0" mesh="sts3215_03a_v1" material="sts3215_03a_v1_material" />\r
\r
            <body name="r1_wrist" pos="-0.1349 0.0052 0" quat="1 0 0 -1">\r
\r
              <joint axis="0 0 1" name="r1_wrist_flex" type="hinge" range="-1.658063 1.658063" class="sts3215" />\r
              <inertial pos="-0.000103312 -0.0386143 0.0281156" mass="0.079" fullinertia="3.68263e-05 2.5391e-05 2.1e-05 1.7893e-08 -5.28128e-08 3.6412e-06" />\r
\r
              <geom type="mesh" class="visual" pos="0 -0.0424 0.0306" quat="1 1 1 -1" mesh="sts3215_03a_no_horn_v1" material="sts3215_03a_no_horn_v1_material" />\r
              <geom type="mesh" class="visual" pos="0 -0.028 0.0181" quat="1 -1 -1 -1" mesh="wrist_roll_pitch_so101_v2" material="wrist_roll_pitch_so101_v2_material" />\r
              <body name="r1_gripper" pos="5.55112e-17 -0.0611 0.0181" quat="0.0172091 -0.0172091 0.706897 0.706897">\r
\r
                <joint axis="0 0 1" name="r1_wrist_roll" type="hinge" range="-2.7438473 2.8412063" class="sts3215" />\r
                <inertial pos="0.000214 0.000245 -0.025187" mass="0.087" fullinertia="2.75087e-05 4.33657e-05 3.45059e-05 -3.35241e-07 -5.7352e-06 -5.17847e-08" />\r
\r
                <geom type="mesh" class="visual" pos="0.0077 0.0001 -0.0234" quat="1 -1 0 0" mesh="sts3215_03a_v1" material="sts3215_03a_v1_material" />\r
\r
                <geom type="mesh" class="visual" pos="0 -0.000218 0.00095" quat="0 1 0 0" mesh="wrist_roll_follower_so101_v1" material="wrist_roll_follower_so101_v1_material" />\r
                <site group="3" name="r1_gripperframe" pos="0.012 -0.000218 -0.098127" quat="1 0 1 0" />\r
\r
                <body name="r1_camera_mount">\r
                  <camera name="r1_wrist_cam" mode="fixed" pos="-0.00296 0.05436 -0.05310" quat="0.958280 -0.285792 -0.001556 0.004547" fovy="61" />\r
                  <geom type="mesh" mass="0.012" class="visual" pos="0 -0.000218 0.00095" quat="0 1 0 0" mesh="wrist_roll_follower_so101_camera_mount" material="wrist_roll_follower_so101_v1_material" />\r
                  </body>\r
\r
                <body name="r1_moving_jaw_so101_v1" pos="0.0202 0.0188 -0.0234" quat="1 1 0 0">\r
\r
                  <joint axis="0 0 1" name="r1_gripper" type="hinge" range="-0.174533 1.7453292" class="sts3215" />\r
                  <inertial pos="-0.001575 -0.0300244 0.0192755" mass="0.012" fullinertia="6.61427e-06 1.89032e-06 5.28738e-06 -3.19807e-07 -5.90717e-09 -1.09945e-07" />\r
\r
                  <geom type="mesh" class="visual" pos="0 0 0.0189" quat="1 0 0 0" mesh="moving_jaw_so101_v1" material="moving_jaw_so101_v1_material" />\r
\r
                  </body>\r
              <site name="r1_tcp" pos="-0.0081 0 -0.101" size=".002" /><camera name="wrist1" pos="0.01 -.055 -.015" xyaxes="1 0 0 0 .85 .53" fovy="72" /></body>\r
            </body>\r
          </body>\r
        </body>\r
      </body>\r
    </body>\r
  <body name="r2_base" pos="0.54 -0.15 0.6" childclass="so101" euler="0 0 3.141592653589793">\r
      <inertial pos="0.0137179 -5.19711e-05 0.0334843" mass="0.147" fullinertia="0.000114686 0.000136117 0.000130364 -4.59787e-07 4.97151e-06 9.75275e-08" />\r
\r
      <geom type="mesh" class="visual" pos="-0.006365 -9.9e-05 -0.0024" quat="1 1 1 1" mesh="base_motor_holder_so101_v1" material="base_motor_holder_so101_v1_material" />\r
\r
      <geom type="mesh" class="visual" pos="-0.006365 0 -0.0024" quat="1 1 1 1" mesh="base_so101_v2" material="base_so101_v2_material" />\r
\r
      <geom type="mesh" class="visual" pos="0.0263353 0 0.0437" quat="1 0 0 0" mesh="sts3215_03a_v1" material="sts3215_03a_v1_material" />\r
\r
      <geom type="mesh" class="visual" pos="-0.0309827 -0.000199 0.0474" quat="1 1 1 1" mesh="waveshare_mounting_plate_so101_v2" material="waveshare_mounting_plate_so101_v2_material" />\r
\r
      <site group="3" name="r2_baseframe" pos="0 0 0" quat="1 0 0 0" />\r
\r
      <body name="r2_shoulder" pos="0.0388353 0 0.0624" quat="0 0 -1 0">\r
\r
        <joint axis="0 0 1" name="r2_shoulder_pan" type="hinge" range="-1.91986 1.91986" class="sts3215" />\r
        <inertial pos="-0.0307604 -1.7e-05 -0.0252713" mass="0.100006" fullinertia="8.3759e-05 8.10403e-05 2.39783e-05 7.55525e-08 -1.16342e-06 1.54663e-07" />\r
\r
        <geom type="mesh" class="visual" pos="-0.030399 0.000422 -0.0417" quat="1 1 1 -1" mesh="sts3215_03a_v1" material="sts3215_03a_v1_material" />\r
        <geom type="mesh" class="visual" pos="-0.067599 -0.0001778 0.01585" quat="1 1 -1 1" mesh="motor_holder_so101_base_v1" material="motor_holder_so101_base_v1_material" />\r
        <geom type="mesh" class="visual" pos="0.012201 2.2e-05 0.0464" quat="1 -1 0 0" mesh="rotation_pitch_so101_v1" material="rotation_pitch_so101_v1_material" />\r
\r
        <body name="r2_upper_arm" pos="-0.0303992 -0.0182778 -0.0542" quat="1 -1 -1 -1">\r
\r
          <joint axis="0 0 1" name="r2_shoulder_lift" type="hinge" range="-1.7453293 1.7453293" class="sts3215" />\r
          <inertial pos="-0.089847 -0.008382 0.018409" mass="0.103" fullinertia="4.08002e-05 0.000147318 0.000142487 -1.97819e-05 -4.03016e-08 8.97326e-09" />\r
\r
          <geom type="mesh" class="visual" pos="-0.11257 -0.0155 0.0187" quat="0 -1 1 0" mesh="sts3215_03a_v1" material="sts3215_03a_v1_material" />\r
          <geom type="mesh" class="visual" pos="-0.065085 0.012 0.0182" quat="0 1 0 0" mesh="upper_arm_so101_v1" material="upper_arm_so101_v1_material" />\r
          <body name="r2_lower_arm" pos="-0.11257 -0.028 0" quat="1 0 0 1">\r
\r
\r
            <joint axis="0 0 1" name="r2_elbow_flex" type="hinge" range="-1.69 1.69" class="sts3215" />\r
            <inertial pos="-0.098070 0.0032438 0.018283" mass="0.104" fullinertia="2.87438e-05 0.000159844 0.00014529 7.41152e-06 1.26409e-06 -4.90188e-08" />\r
\r
            <geom type="mesh" class="visual" pos="-0.06485 -0.032 0.0182" quat="0 1 0 0" mesh="under_arm_so101_v1" material="under_arm_so101_v1_material" />\r
            <geom type="mesh" class="visual" pos="-0.06485 -0.032 0.018" quat="0 -1 0 0" mesh="motor_holder_so101_wrist_v1" material="motor_holder_so101_wrist_v1_material" />\r
            <geom type="mesh" class="visual" pos="-0.1224 0.0052 0.0187" quat="0 0 1 0" mesh="sts3215_03a_v1" material="sts3215_03a_v1_material" />\r
\r
            <body name="r2_wrist" pos="-0.1349 0.0052 0" quat="1 0 0 -1">\r
\r
              <joint axis="0 0 1" name="r2_wrist_flex" type="hinge" range="-1.658063 1.658063" class="sts3215" />\r
              <inertial pos="-0.000103312 -0.0386143 0.0281156" mass="0.079" fullinertia="3.68263e-05 2.5391e-05 2.1e-05 1.7893e-08 -5.28128e-08 3.6412e-06" />\r
\r
              <geom type="mesh" class="visual" pos="0 -0.0424 0.0306" quat="1 1 1 -1" mesh="sts3215_03a_no_horn_v1" material="sts3215_03a_no_horn_v1_material" />\r
              <geom type="mesh" class="visual" pos="0 -0.028 0.0181" quat="1 -1 -1 -1" mesh="wrist_roll_pitch_so101_v2" material="wrist_roll_pitch_so101_v2_material" />\r
              <body name="r2_gripper" pos="5.55112e-17 -0.0611 0.0181" quat="0.0172091 -0.0172091 0.706897 0.706897">\r
\r
                <joint axis="0 0 1" name="r2_wrist_roll" type="hinge" range="-2.7438473 2.8412063" class="sts3215" />\r
                <inertial pos="0.000214 0.000245 -0.025187" mass="0.087" fullinertia="2.75087e-05 4.33657e-05 3.45059e-05 -3.35241e-07 -5.7352e-06 -5.17847e-08" />\r
\r
                <geom type="mesh" class="visual" pos="0.0077 0.0001 -0.0234" quat="1 -1 0 0" mesh="sts3215_03a_v1" material="sts3215_03a_v1_material" />\r
\r
                <geom type="mesh" class="visual" pos="0 -0.000218 0.00095" quat="0 1 0 0" mesh="wrist_roll_follower_so101_v1" material="wrist_roll_follower_so101_v1_material" />\r
                <site group="3" name="r2_gripperframe" pos="0.012 -0.000218 -0.098127" quat="1 0 1 0" />\r
\r
                <body name="r2_camera_mount">\r
                  <camera name="r2_wrist_cam" mode="fixed" pos="-0.00296 0.05436 -0.05310" quat="0.958280 -0.285792 -0.001556 0.004547" fovy="61" />\r
                  <geom type="mesh" mass="0.012" class="visual" pos="0 -0.000218 0.00095" quat="0 1 0 0" mesh="wrist_roll_follower_so101_camera_mount" material="wrist_roll_follower_so101_v1_material" />\r
                  </body>\r
\r
                <body name="r2_moving_jaw_so101_v1" pos="0.0202 0.0188 -0.0234" quat="1 1 0 0">\r
\r
                  <joint axis="0 0 1" name="r2_gripper" type="hinge" range="-0.174533 1.7453292" class="sts3215" />\r
                  <inertial pos="-0.001575 -0.0300244 0.0192755" mass="0.012" fullinertia="6.61427e-06 1.89032e-06 5.28738e-06 -3.19807e-07 -5.90717e-09 -1.09945e-07" />\r
\r
                  <geom type="mesh" class="visual" pos="0 0 0.0189" quat="1 0 0 0" mesh="moving_jaw_so101_v1" material="moving_jaw_so101_v1_material" />\r
\r
                  </body>\r
              <site name="r2_tcp" pos="-0.0081 0 -0.101" size=".002" /><camera name="wrist2" pos="0.01 -.055 -.015" xyaxes="1 0 0 0 .85 .53" fovy="72" /></body>\r
            </body>\r
          </body>\r
        </body>\r
      </body>\r
    </body>\r
  </worldbody>\r
  <actuator>\r
    <position name="a1_lift_drive" joint="a1_lift" kp="1900" kv="65" ctrlrange="0 0.13" />\r
    <position name="a1_roll_drive" joint="a1_roll" kp="35" kv="3" ctrlrange="0 3.14159265" />\r
    <position name="a2_push_drive" joint="a2_push" kp="1200" kv="65" ctrlrange="0 0.405" />\r
    <position name="a3_x_drive" joint="a3_x" kp="2000" kv="65" ctrlrange="-0.7 3.30" />\r
    <position name="a3_y_drive" joint="a3_y" kp="1400" kv="65" ctrlrange="-0.33 0.34" />\r
  <position class="sts3215" name="r1_shoulder_pan" joint="r1_shoulder_pan" ctrlrange="-1.91986 1.91986" />\r
    <position class="sts3215" name="r1_shoulder_lift" joint="r1_shoulder_lift" ctrlrange="-1.74533 1.74533" />\r
    <position class="sts3215" name="r1_elbow_flex" joint="r1_elbow_flex" ctrlrange="-1.69 1.69" />\r
    <position class="sts3215" name="r1_wrist_flex" joint="r1_wrist_flex" ctrlrange="-1.65806 1.65806" />\r
    <position class="sts3215" name="r1_wrist_roll" joint="r1_wrist_roll" ctrlrange="-2.74385 2.84121" />\r
    <position class="sts3215" name="r1_gripper" joint="r1_gripper" ctrlrange="-0.17453 1.74533" />\r
  <position class="sts3215" name="r2_shoulder_pan" joint="r2_shoulder_pan" ctrlrange="-1.91986 1.91986" />\r
    <position class="sts3215" name="r2_shoulder_lift" joint="r2_shoulder_lift" ctrlrange="-1.74533 1.74533" />\r
    <position class="sts3215" name="r2_elbow_flex" joint="r2_elbow_flex" ctrlrange="-1.69 1.69" />\r
    <position class="sts3215" name="r2_wrist_flex" joint="r2_wrist_flex" ctrlrange="-1.65806 1.65806" />\r
    <position class="sts3215" name="r2_wrist_roll" joint="r2_wrist_roll" ctrlrange="-2.74385 2.84121" />\r
    <position class="sts3215" name="r2_gripper" joint="r2_gripper" ctrlrange="-0.17453 1.74533" />\r
  <position class="sts3215" name="r3_shoulder_pan" joint="r3_shoulder_pan" ctrlrange="-1.91986 1.91986" />\r
    <position class="sts3215" name="r3_shoulder_lift" joint="r3_shoulder_lift" ctrlrange="-1.74533 1.74533" />\r
    <position class="sts3215" name="r3_elbow_flex" joint="r3_elbow_flex" ctrlrange="-1.69 1.69" />\r
    <position class="sts3215" name="r3_wrist_flex" joint="r3_wrist_flex" ctrlrange="-1.65806 1.65806" />\r
    <position class="sts3215" name="r3_wrist_roll" joint="r3_wrist_roll" ctrlrange="-2.74385 2.84121" />\r
    <position class="sts3215" name="r3_gripper" joint="r3_gripper" ctrlrange="-0.17453 1.74533" />\r
  </actuator>\r
</mujoco>\r
`;var On=Uint8Array,Yn=Uint16Array,Bc=Int32Array,zc=new On([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Hc=new On([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ch=new On([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Jd=function(i,e){for(var t=new Yn(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new Bc(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},Qd=Jd(zc,2),g1=Qd.b,kl=Qd.r;g1[28]=258,kl[258]=28;var v1=Jd(Hc,0),uh=v1.r,Bl=new Yn(32768);for(var Jt=0;Jt<32768;++Jt){var $i=(Jt&43690)>>1|(Jt&21845)<<1;$i=($i&52428)>>2|($i&13107)<<2,$i=($i&61680)>>4|($i&3855)<<4,Bl[Jt]=(($i&65280)>>8|($i&255)<<8)>>1}var Ks=(function(i,e,t){for(var n=i.length,r=0,s=new Yn(e);r<n;++r)i[r]&&++s[i[r]-1];var o=new Yn(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var c;if(t){c=new Yn(1<<e);var h=15-e;for(r=0;r<n;++r)if(i[r])for(var d=r<<4|i[r],f=e-i[r],m=o[i[r]-1]++<<f,_=m|(1<<f)-1;m<=_;++m)c[Bl[m]>>h]=d}else for(c=new Yn(n),r=0;r<n;++r)i[r]&&(c[r]=Bl[o[i[r]-1]++]>>15-i[r]);return c}),Fr=new On(288);for(var Jt=0;Jt<144;++Jt)Fr[Jt]=8;for(var Jt=144;Jt<256;++Jt)Fr[Jt]=9;for(var Jt=256;Jt<280;++Jt)Fr[Jt]=7;for(var Jt=280;Jt<288;++Jt)Fr[Jt]=8;var vo=new On(32);for(var Jt=0;Jt<32;++Jt)vo[Jt]=5;var y1=Ks(Fr,9,0),b1=Ks(vo,5,0),ef=function(i){return(i+7)/8|0},tf=function(i,e,t){return(t==null||t>i.length)&&(t=i.length),new On(i.subarray(e,t))},x1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Do=function(i,e,t){var n=new Error(e||x1[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Do),!t)throw n;return n},Fi=function(i,e,t){t<<=e&7;var n=e/8|0;i[n]|=t,i[n+1]|=t>>8},Cs=function(i,e,t){t<<=e&7;var n=e/8|0;i[n]|=t,i[n+1]|=t>>8,i[n+2]|=t>>16},Qo=function(i,e){for(var t=[],n=0;n<i.length;++n)i[n]&&t.push({s:n,f:i[n]});var r=t.length,s=t.slice();if(!r)return{t:rf,l:0};if(r==1){var o=new On(t[0].s+1);return o[t[0].s]=1,{t:o,l:1}}t.sort(function(U,A){return U.f-A.f}),t.push({s:-1,f:25001});var c=t[0],h=t[1],d=0,f=1,m=2;for(t[0]={s:-1,f:c.f+h.f,l:c,r:h};f!=r-1;)c=t[t[d].f<t[m].f?d++:m++],h=t[d!=f&&t[d].f<t[m].f?d++:m++],t[f++]={s:-1,f:c.f+h.f,l:c,r:h};for(var _=s[0].s,n=1;n<r;++n)s[n].s>_&&(_=s[n].s);var v=new Yn(_+1),x=zl(t[f-1],v,0);if(x>e){var n=0,w=0,g=x-e,b=1<<g;for(s.sort(function(A,M){return v[M.s]-v[A.s]||A.f-M.f});n<r;++n){var I=s[n].s;if(v[I]>e)w+=b-(1<<x-v[I]),v[I]=e;else break}for(w>>=g;w>0;){var F=s[n].s;v[F]<e?w-=1<<e-v[F]++-1:++n}for(;n>=0&&w;--n){var D=s[n].s;v[D]==e&&(--v[D],++w)}x=e}return{t:new On(v),l:x}},zl=function(i,e,t){return i.s==-1?Math.max(zl(i.l,e,t+1),zl(i.r,e,t+1)):e[i.s]=t},hh=function(i){for(var e=i.length;e&&!i[--e];);for(var t=new Yn(++e),n=0,r=i[0],s=1,o=function(h){t[n++]=h},c=1;c<=e;++c)if(i[c]==r&&c!=e)++s;else{if(!r&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(r),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(r);s=1,r=i[c]}return{c:t.subarray(0,n),n:e}},Ps=function(i,e){for(var t=0,n=0;n<e.length;++n)t+=i[n]*e[n];return t},nf=function(i,e,t){var n=t.length,r=ef(e+2);i[r]=n&255,i[r+1]=n>>8,i[r+2]=i[r]^255,i[r+3]=i[r+1]^255;for(var s=0;s<n;++s)i[r+s+4]=t[s];return(r+4+n)*8},dh=function(i,e,t,n,r,s,o,c,h,d,f){Fi(e,f++,t),++r[256];for(var m=Qo(r,15),_=m.t,v=m.l,x=Qo(s,15),w=x.t,g=x.l,b=hh(_),I=b.c,F=b.n,D=hh(w),U=D.c,A=D.n,M=new Yn(19),C=0;C<I.length;++C)++M[I[C]&31];for(var C=0;C<U.length;++C)++M[U[C]&31];for(var H=Qo(M,7),N=H.t,q=H.l,Y=19;Y>4&&!N[ch[Y-1]];--Y);var ie=d+5<<3,B=Ps(r,Fr)+Ps(s,vo)+o,ne=Ps(r,_)+Ps(s,w)+o+14+3*Y+Ps(M,N)+2*M[16]+3*M[17]+7*M[18];if(h>=0&&ie<=B&&ie<=ne)return nf(e,f,i.subarray(h,h+d));var oe,re,Se,ce;if(Fi(e,f,1+(ne<B)),f+=2,ne<B){oe=Ks(_,v,0),re=_,Se=Ks(w,g,0),ce=w;var de=Ks(N,q,0);Fi(e,f,F-257),Fi(e,f+5,A-1),Fi(e,f+10,Y-4),f+=14;for(var C=0;C<Y;++C)Fi(e,f+3*C,N[ch[C]]);f+=3*Y;for(var ve=[I,U],Ye=0;Ye<2;++Ye)for(var rt=ve[Ye],C=0;C<rt.length;++C){var ee=rt[C]&31;Fi(e,f,de[ee]),f+=N[ee],ee>15&&(Fi(e,f,rt[C]>>5&127),f+=rt[C]>>12)}}else oe=y1,re=Fr,Se=b1,ce=vo;for(var C=0;C<c;++C){var xe=n[C];if(xe>255){var ee=xe>>18&31;Cs(e,f,oe[ee+257]),f+=re[ee+257],ee>7&&(Fi(e,f,xe>>23&31),f+=zc[ee]);var ze=xe&31;Cs(e,f,Se[ze]),f+=ce[ze],ze>3&&(Cs(e,f,xe>>5&8191),f+=Hc[ze])}else Cs(e,f,oe[xe]),f+=re[xe]}return Cs(e,f,oe[256]),f+re[256]},S1=new Bc([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),rf=new On(0),M1=function(i,e,t,n,r,s){var o=s.z||i.length,c=new On(n+o+5*(1+Math.ceil(o/7e3))+r),h=c.subarray(n,c.length-r),d=s.l,f=(s.r||0)&7;if(e){f&&(h[0]=s.r>>3);for(var m=S1[e-1],_=m>>13,v=m&8191,x=(1<<t)-1,w=s.p||new Yn(32768),g=s.h||new Yn(x+1),b=Math.ceil(t/3),I=2*b,F=function(me){return(i[me]^i[me+1]<<b^i[me+2]<<I)&x},D=new Bc(25e3),U=new Yn(288),A=new Yn(32),M=0,C=0,H=s.i||0,N=0,q=s.w||0,Y=0;H+2<o;++H){var ie=F(H),B=H&32767,ne=g[ie];if(w[B]=ne,g[ie]=B,q<=H){var oe=o-H;if((M>7e3||N>24576)&&(oe>423||!d)){f=dh(i,h,0,D,U,A,C,N,Y,H-Y,f),N=M=C=0,Y=H;for(var re=0;re<286;++re)U[re]=0;for(var re=0;re<30;++re)A[re]=0}var Se=2,ce=0,de=v,ve=B-ne&32767;if(oe>2&&ie==F(H-ve))for(var Ye=Math.min(_,oe)-1,rt=Math.min(32767,H),ee=Math.min(258,oe);ve<=rt&&--de&&B!=ne;){if(i[H+Se]==i[H+Se-ve]){for(var xe=0;xe<ee&&i[H+xe]==i[H+xe-ve];++xe);if(xe>Se){if(Se=xe,ce=ve,xe>Ye)break;for(var ze=Math.min(ve,xe-2),et=0,re=0;re<ze;++re){var le=H-ve+re&32767,Le=w[le],Ft=le-Le&32767;Ft>et&&(et=Ft,ne=le)}}}B=ne,ne=w[B],ve+=B-ne&32767}if(ce){D[N++]=268435456|kl[Se]<<18|uh[ce];var lt=kl[Se]&31,nt=uh[ce]&31;C+=zc[lt]+Hc[nt],++U[257+lt],++A[nt],q=H+Se,++M}else D[N++]=i[H],++U[i[H]]}}for(H=Math.max(H,q);H<o;++H)D[N++]=i[H],++U[i[H]];f=dh(i,h,d,D,U,A,C,N,Y,H-Y,f),d||(s.r=f&7|h[f/8|0]<<3,f-=7,s.h=g,s.p=w,s.i=H,s.w=q)}else{for(var H=s.w||0;H<o+d;H+=65535){var pe=H+65535;pe>=o&&(h[f/8|0]=d,pe=o),f=nf(h,f+1,i.subarray(H,pe))}s.i=o}return tf(c,0,n+ef(f)+r)},E1=(function(){for(var i=new Int32Array(256),e=0;e<256;++e){for(var t=e,n=9;--n;)t=(t&1&&-306674912)^t>>>1;i[e]=t}return i})(),w1=function(){var i=-1;return{p:function(e){for(var t=i,n=0;n<e.length;++n)t=E1[t&255^e[n]]^t>>>8;i=t},d:function(){return~i}}},T1=function(i,e,t,n,r){if(!r&&(r={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),o=new On(s.length+i.length);o.set(s),o.set(i,s.length),i=o,r.w=s.length}return M1(i,e.level==null?6:e.level,e.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(i.length)))*1.5):20:12+e.mem,t,n,r)},sf=function(i,e){var t={};for(var n in i)t[n]=i[n];for(var n in e)t[n]=e[n];return t},Sn=function(i,e,t){for(;t;++e)i[e]=t,t>>>=8};function A1(i,e){return T1(i,e||{},0,0)}var af=function(i,e,t,n){for(var r in i){var s=i[r],o=e+r,c=n;Array.isArray(s)&&(c=sf(n,s[1]),s=s[0]),ArrayBuffer.isView(s)?t[o]=[s,c]:(t[o+="/"]=[new On(0),c],af(s,o,t,n))}},fh=typeof TextEncoder<"u"&&new TextEncoder,R1=typeof TextDecoder<"u"&&new TextDecoder,C1=0;try{R1.decode(rf,{stream:!0}),C1=1}catch{}function Hl(i,e){var t;if(fh)return fh.encode(i);for(var n=i.length,r=new On(i.length+(i.length>>1)),s=0,o=function(d){r[s++]=d},t=0;t<n;++t){if(s+5>r.length){var c=new On(s+8+(n-t<<1));c.set(r),r=c}var h=i.charCodeAt(t);h<128||e?o(h):h<2048?(o(192|h>>6),o(128|h&63)):h>55295&&h<57344?(h=65536+(h&1047552)|i.charCodeAt(++t)&1023,o(240|h>>18),o(128|h>>12&63),o(128|h>>6&63),o(128|h&63)):(o(224|h>>12),o(128|h>>6&63),o(128|h&63))}return tf(r,0,s)}var Gl=function(i){var e=0;if(i)for(var t in i){var n=i[t].length;n>65535&&Do(9),e+=n+4}return e},ph=function(i,e,t,n,r,s,o,c){var h=n.length,d=t.extra,f=c&&c.length,m=Gl(d);Sn(i,e,o!=null?33639248:67324752),e+=4,o!=null&&(i[e++]=20,i[e++]=t.os),i[e]=20,e+=2,i[e++]=t.flag<<1|(s<0&&8),i[e++]=r&&8,i[e++]=t.compression&255,i[e++]=t.compression>>8;var _=new Date(t.mtime==null?Date.now():t.mtime),v=_.getFullYear()-1980;if((v<0||v>119)&&Do(10),Sn(i,e,v<<25|_.getMonth()+1<<21|_.getDate()<<16|_.getHours()<<11|_.getMinutes()<<5|_.getSeconds()>>1),e+=4,s!=-1&&(Sn(i,e,t.crc),Sn(i,e+4,s<0?-s-2:s),Sn(i,e+8,t.size)),Sn(i,e+12,h),Sn(i,e+14,m),e+=16,o!=null&&(Sn(i,e,f),Sn(i,e+6,t.attrs),Sn(i,e+10,o),e+=14),i.set(n,e),e+=h,m)for(var x in d){var w=d[x],g=w.length;Sn(i,e,+x),Sn(i,e+2,g),i.set(w,e+4),e+=4+g}return f&&(i.set(c,e),e+=f),e},P1=function(i,e,t,n,r){Sn(i,e,101010256),Sn(i,e+8,t),Sn(i,e+10,t),Sn(i,e+12,n),Sn(i,e+16,r)};function L1(i,e){e||(e={});var t={},n=[];af(i,"",t,e);var r=0,s=0;for(var o in t){var c=t[o],h=c[0],d=c[1],f=d.level==0?0:8,m=Hl(o),_=m.length,v=d.comment,x=v&&Hl(v),w=x&&x.length,g=Gl(d.extra);_>65535&&Do(11);var b=f?A1(h,d):h,I=b.length,F=w1();F.p(h),n.push(sf(d,{size:h.length,crc:F.d(),c:b,f:m,m:x,u:_!=o.length||x&&v.length!=w,o:r,compression:f})),r+=30+_+g+I,s+=76+2*(_+g)+(w||0)+I}for(var D=new On(s+22),U=r,A=s-r,M=0;M<n.length;++M){var m=n[M];ph(D,m.o,m,m.f,m.u,m.c.length);var C=30+m.f.length+Gl(m.extra);D.set(m.c,m.o+C),ph(D,r,m,m.f,m.u,m.c.length,m.o,m.m),r+=16+C+(m.m?m.m.length:0)}return P1(D,r,n.length,A,U),D}const Gc="187",rs={ROTATE:0,DOLLY:1,PAN:2},is={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},I1=0,mh=1,D1=2,$s=1,N1=2,Xs=3,ur=0,Wn=1,Vn=2,ss=0,Zs=1,_h=2,gh=3,vh=4,F1=5,ns=100,U1=101,O1=102,k1=103,B1=104,z1=200,H1=201,G1=202,V1=203,of=204,lf=205,W1=206,X1=207,j1=208,q1=209,Y1=210,K1=211,$1=212,Z1=213,J1=214,Vl=0,Wl=1,Xl=2,ta=3,jl=4,ql=5,Yl=6,Kl=7,cf=0,Q1=1,ey=2,ji=0,uf=1,hf=2,df=3,Vc=4,ff=5,pf=6,mf=7,yh="attached",ty="detached",_f=300,us=301,na=302,el=303,tl=304,hs=1e3,Ei=1001,yo=1002,dn=1003,gf=1004,js=1005,Mn=1006,lo=1007,wi=1008,qn=1009,vf=1010,yf=1011,ia=1012,Wc=1013,Ri=1014,ti=1015,Ci=1016,Xc=1017,jc=1018,ds=1020,bf=35902,xf=35899,Sf=1021,Mf=1022,ci=1023,hr=1026,lr=1027,qc=1028,Yc=1029,Ur=1030,Kc=1031,$c=1033,co=33776,uo=33777,ho=33778,fo=33779,$l=35840,Zl=35841,Jl=35842,Ql=35843,ec=36196,tc=37492,nc=37496,ic=37488,rc=37489,bo=37490,sc=37491,ac=37808,oc=37809,lc=37810,cc=37811,uc=37812,hc=37813,dc=37814,fc=37815,pc=37816,mc=37817,_c=37818,gc=37819,vc=37820,yc=37821,bc=36492,xc=36494,Sc=36495,Mc=36283,Ec=36284,xo=36285,wc=36286,ra=2300,sa=2301,nl=2302,bh=2303,xh=2400,Sh=2401,Mh=2402,ny=2500,iy=0,Ef=1,Tc=2,ry=3200,Ac=0,sy=1,or="",hn="srgb",$n="srgb-linear",So="linear",Wt="srgb",il=7680,ay=519,oy=512,ly=513,cy=514,wf=515,uy=516,hy=517,Tf=518,Af=519,Rf=35044,Eh="300 es",ui=2e3,aa=2001;function dy(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function py(){const i=oa("canvas");return i.style.display="block",i}const wh={};function Mo(...i){const e="THREE."+i.shift();console.log(e,...i)}function Cf(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ft(...i){i=Cf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Mt(...i){i=Cf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function as(...i){const e=i.join(" ");e in wh||(wh[e]=!0,ft(...i))}function my(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const _y={[Vl]:Vl,[Xl]:Yl,[jl]:jl,[ta]:ql,[Wl]:Wl,[Yl]:Xl,[Kl]:Kl,[ql]:ta};class pr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Th=1234567;const Js=Math.PI/180,fs=180/Math.PI;function Pi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function Lt(i,e,t){return Math.max(e,Math.min(t,i))}function Zc(i,e){return(i%e+e)%e}function gy(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function vy(i,e,t){return i!==e?(t-i)/(e-i):0}function Qs(i,e,t){return(1-t)*i+t*e}function yy(i,e,t,n){return Qs(i,e,1-Math.exp(-t*n))}function by(i,e=1){return e-Math.abs(Zc(i,e*2)-e)}function xy(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Sy(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function My(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ey(i,e){return i+Math.random()*(e-i)}function wy(i){return i*(.5-Math.random())}function Ty(i){i!==void 0&&(Th=i);let e=Th+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ay(i){return i*Js}function Ry(i){return i*fs}function Cy(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Py(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Pf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ly(i,e,t,n,r){const s=Math.cos,o=Math.sin,c=s(t/2),h=o(t/2),d=s((e+n)/2),f=o((e+n)/2),m=s((e-n)/2),_=o((e-n)/2),v=s((n-e)/2),x=o((n-e)/2);switch(r){case"XYX":i.set(c*f,h*m,h*_,c*d);break;case"YZY":i.set(h*_,c*f,h*m,c*d);break;case"ZXZ":i.set(h*m,h*_,c*f,c*d);break;case"XZX":i.set(c*f,h*x,h*v,c*d);break;case"YXY":i.set(h*v,c*f,h*x,c*d);break;case"ZYZ":i.set(h*x,h*v,c*f,c*d);break;default:ft("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function No(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jc(i,e){if(e.constructor===Float32Array)return i;const t=No(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Qc(i,e){if(e.constructor===Float32Array)return i;const t=No(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Eo={DEG2RAD:Js,RAD2DEG:fs,generateUUID:Pi,clamp:Lt,euclideanModulo:Zc,mapLinear:gy,inverseLerp:vy,lerp:Qs,damp:yy,pingpong:by,smoothstep:xy,smootherstep:Sy,randInt:My,randFloat:Ey,randFloatSpread:wy,seededRandom:Ty,degToRad:Ay,radToDeg:Ry,isPowerOfTwo:Cy,ceilPowerOfTwo:Py,floorPowerOfTwo:Pf,setQuaternionFromProperEuler:Ly,normalize:Qc,denormalize:Jc},vu=class vu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vu.prototype.isVector2=!0;let bt=vu;class zt{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,c){let h=n[r+0],d=n[r+1],f=n[r+2],m=n[r+3],_=s[o+0],v=s[o+1],x=s[o+2],w=s[o+3];if(m!==w||h!==_||d!==v||f!==x){let g=h*_+d*v+f*x+m*w;g<0&&(_=-_,v=-v,x=-x,w=-w,g=-g);let b=1-c;if(g<.9995){const I=Math.acos(g),F=Math.sin(I);b=Math.sin(b*I)/F,c=Math.sin(c*I)/F,h=h*b+_*c,d=d*b+v*c,f=f*b+x*c,m=m*b+w*c}else{h=h*b+_*c,d=d*b+v*c,f=f*b+x*c,m=m*b+w*c;const I=1/Math.sqrt(h*h+d*d+f*f+m*m);h*=I,d*=I,f*=I,m*=I}}e[t]=h,e[t+1]=d,e[t+2]=f,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,r,s,o){const c=n[r],h=n[r+1],d=n[r+2],f=n[r+3],m=s[o],_=s[o+1],v=s[o+2],x=s[o+3];return e[t]=c*x+f*m+h*v-d*_,e[t+1]=h*x+f*_+d*m-c*v,e[t+2]=d*x+f*v+c*_-h*m,e[t+3]=f*x-c*m-h*_-d*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,c=Math.cos,h=Math.sin,d=c(n/2),f=c(r/2),m=c(s/2),_=h(n/2),v=h(r/2),x=h(s/2);switch(o){case"XYZ":this._x=_*f*m+d*v*x,this._y=d*v*m-_*f*x,this._z=d*f*x+_*v*m,this._w=d*f*m-_*v*x;break;case"YXZ":this._x=_*f*m+d*v*x,this._y=d*v*m-_*f*x,this._z=d*f*x-_*v*m,this._w=d*f*m+_*v*x;break;case"ZXY":this._x=_*f*m-d*v*x,this._y=d*v*m+_*f*x,this._z=d*f*x+_*v*m,this._w=d*f*m-_*v*x;break;case"ZYX":this._x=_*f*m-d*v*x,this._y=d*v*m+_*f*x,this._z=d*f*x-_*v*m,this._w=d*f*m+_*v*x;break;case"YZX":this._x=_*f*m+d*v*x,this._y=d*v*m+_*f*x,this._z=d*f*x-_*v*m,this._w=d*f*m-_*v*x;break;case"XZY":this._x=_*f*m-d*v*x,this._y=d*v*m-_*f*x,this._z=d*f*x+_*v*m,this._w=d*f*m+_*v*x;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],c=t[5],h=t[9],d=t[2],f=t[6],m=t[10],_=n+c+m;if(_>0){const v=.5/Math.sqrt(_+1);this._w=.25/v,this._x=(f-h)*v,this._y=(s-d)*v,this._z=(o-r)*v}else if(n>c&&n>m){const v=2*Math.sqrt(1+n-c-m);this._w=(f-h)/v,this._x=.25*v,this._y=(r+o)/v,this._z=(s+d)/v}else if(c>m){const v=2*Math.sqrt(1+c-n-m);this._w=(s-d)/v,this._x=(r+o)/v,this._y=.25*v,this._z=(h+f)/v}else{const v=2*Math.sqrt(1+m-n-c);this._w=(o-r)/v,this._x=(s+d)/v,this._y=(h+f)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,c=t._x,h=t._y,d=t._z,f=t._w;return this._x=n*f+o*c+r*d-s*h,this._y=r*f+o*h+s*c-n*d,this._z=s*f+o*d+n*h-r*c,this._w=o*f-n*c-r*h-s*d,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,c=this.dot(e);c<0&&(n=-n,r=-r,s=-s,o=-o,c=-c);let h=1-t;if(c<.9995){const d=Math.acos(c),f=Math.sin(d);h=Math.sin(h*d)/f,t=Math.sin(t*d)/f,this._x=this._x*h+n*t,this._y=this._y*h+r*t,this._z=this._z*h+s*t,this._w=this._w*h+o*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+r*t,this._z=this._z*h+s*t,this._w=this._w*h+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const yu=class yu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ah.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ah.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,c=e.z,h=e.w,d=2*(o*r-c*n),f=2*(c*t-s*r),m=2*(s*n-o*t);return this.x=t+h*d+o*m-c*f,this.y=n+h*f+c*d-s*m,this.z=r+h*m+s*f-o*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,c=t.y,h=t.z;return this.x=r*h-s*c,this.y=s*o-n*h,this.z=n*c-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rl.copy(this).projectOnVector(e),this.sub(rl)}reflect(e){return this.sub(rl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yu.prototype.isVector3=!0;let K=yu;const rl=new K,Ah=new zt,bu=class bu{constructor(e,t,n,r,s,o,c,h,d){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,c,h,d)}set(e,t,n,r,s,o,c,h,d){const f=this.elements;return f[0]=e,f[1]=r,f[2]=c,f[3]=t,f[4]=s,f[5]=h,f[6]=n,f[7]=o,f[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],c=n[3],h=n[6],d=n[1],f=n[4],m=n[7],_=n[2],v=n[5],x=n[8],w=r[0],g=r[3],b=r[6],I=r[1],F=r[4],D=r[7],U=r[2],A=r[5],M=r[8];return s[0]=o*w+c*I+h*U,s[3]=o*g+c*F+h*A,s[6]=o*b+c*D+h*M,s[1]=d*w+f*I+m*U,s[4]=d*g+f*F+m*A,s[7]=d*b+f*D+m*M,s[2]=_*w+v*I+x*U,s[5]=_*g+v*F+x*A,s[8]=_*b+v*D+x*M,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],h=e[6],d=e[7],f=e[8];return t*o*f-t*c*d-n*s*f+n*c*h+r*s*d-r*o*h}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],h=e[6],d=e[7],f=e[8],m=f*o-c*d,_=c*h-f*s,v=d*s-o*h,x=t*m+n*_+r*v;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/x;return e[0]=m*w,e[1]=(r*d-f*n)*w,e[2]=(c*n-r*o)*w,e[3]=_*w,e[4]=(f*t-r*h)*w,e[5]=(r*s-c*t)*w,e[6]=v*w,e[7]=(n*h-d*t)*w,e[8]=(o*t-n*s)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,c){const h=Math.cos(s),d=Math.sin(s);return this.set(n*h,n*d,-n*(h*o+d*c)+o+e,-r*d,r*h,-r*(-d*o+h*c)+c+t,0,0,1),this}scale(e,t){return as("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sl.makeScale(e,t)),this}rotate(e){return as("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sl.makeRotation(-e)),this}translate(e,t){return as("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};bu.prototype.isMatrix3=!0;let wt=bu;const sl=new wt,Rh=new wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ch=new wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Iy(){const i={enabled:!0,workingColorSpace:$n,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Wt&&(r.r=qi(r.r),r.g=qi(r.g),r.b=qi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Wt&&(r.r=os(r.r),r.g=os(r.g),r.b=os(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===or?So:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$n]:{primaries:e,whitePoint:n,transfer:So,toXYZ:Rh,fromXYZ:Ch,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:Wt,toXYZ:Rh,fromXYZ:Ch,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}const Nt=Iy();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Hr;class Dy{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hr===void 0&&(Hr=oa("canvas")),Hr.width=e.width,Hr.height=e.height;const r=Hr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Hr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=oa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=qi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qi(t[n]/255)*255):t[n]=qi(t[n]);return{data:t,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ny=0;class eu{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ny++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,c=r.length;o<c;o++)r[o].isDataTexture?s.push(al(r[o].image)):s.push(al(r[o]))}else s=al(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dy.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}let Fy=0;const ol=new K;class vn extends pr{constructor(e=vn.DEFAULT_IMAGE,t=vn.DEFAULT_MAPPING,n=Ei,r=Ei,s=Mn,o=wi,c=ci,h=qn,d=vn.DEFAULT_ANISOTROPY,f=or){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fy++}),this.uuid=Pi(),this.name="",this.source=new eu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=d,this.format=c,this.internalFormat=null,this.type=h,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ol).x}get height(){return this.source.getSize(ol).y}get depth(){return this.source.getSize(ol).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ft(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_f)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hs:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hs:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=_f;vn.DEFAULT_ANISOTROPY=1;const xu=class xu{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const h=e.elements,d=h[0],f=h[4],m=h[8],_=h[1],v=h[5],x=h[9],w=h[2],g=h[6],b=h[10];if(Math.abs(f-_)<.01&&Math.abs(m-w)<.01&&Math.abs(x-g)<.01){if(Math.abs(f+_)<.1&&Math.abs(m+w)<.1&&Math.abs(x+g)<.1&&Math.abs(d+v+b-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const F=(d+1)/2,D=(v+1)/2,U=(b+1)/2,A=(f+_)/4,M=(m+w)/4,C=(x+g)/4;return F>D&&F>U?F<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(F),r=A/n,s=M/n):D>U?D<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(D),n=A/r,s=C/r):U<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(U),n=M/s,r=C/s),this.set(n,r,s,t),this}let I=Math.sqrt((g-x)*(g-x)+(m-w)*(m-w)+(_-f)*(_-f));return Math.abs(I)<.001&&(I=1),this.x=(g-x)/I,this.y=(m-w)/I,this.z=(_-f)/I,this.w=Math.acos((d+v+b-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this.w=Lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this.w=Lt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xu.prototype.isVector4=!0;let Kt=xu;class Uy extends pr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];const r=n.count;for(let s=0;s<r;s++)this.textures[s]=new vn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new eu(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends Uy{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Lf extends vn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Oy extends vn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Io=class Io{constructor(e,t,n,r,s,o,c,h,d,f,m,_,v,x,w,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,c,h,d,f,m,_,v,x,w,g)}set(e,t,n,r,s,o,c,h,d,f,m,_,v,x,w,g){const b=this.elements;return b[0]=e,b[4]=t,b[8]=n,b[12]=r,b[1]=s,b[5]=o,b[9]=c,b[13]=h,b[2]=d,b[6]=f,b[10]=m,b[14]=_,b[3]=v,b[7]=x,b[11]=w,b[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Io().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/Gr.setFromMatrixColumn(e,0).length(),s=1/Gr.setFromMatrixColumn(e,1).length(),o=1/Gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),c=Math.sin(n),h=Math.cos(r),d=Math.sin(r),f=Math.cos(s),m=Math.sin(s);if(e.order==="XYZ"){const _=o*f,v=o*m,x=c*f,w=c*m;t[0]=h*f,t[4]=-h*m,t[8]=d,t[1]=v+x*d,t[5]=_-w*d,t[9]=-c*h,t[2]=w-_*d,t[6]=x+v*d,t[10]=o*h}else if(e.order==="YXZ"){const _=h*f,v=h*m,x=d*f,w=d*m;t[0]=_+w*c,t[4]=x*c-v,t[8]=o*d,t[1]=o*m,t[5]=o*f,t[9]=-c,t[2]=v*c-x,t[6]=w+_*c,t[10]=o*h}else if(e.order==="ZXY"){const _=h*f,v=h*m,x=d*f,w=d*m;t[0]=_-w*c,t[4]=-o*m,t[8]=x+v*c,t[1]=v+x*c,t[5]=o*f,t[9]=w-_*c,t[2]=-o*d,t[6]=c,t[10]=o*h}else if(e.order==="ZYX"){const _=o*f,v=o*m,x=c*f,w=c*m;t[0]=h*f,t[4]=x*d-v,t[8]=_*d+w,t[1]=h*m,t[5]=w*d+_,t[9]=v*d-x,t[2]=-d,t[6]=c*h,t[10]=o*h}else if(e.order==="YZX"){const _=o*h,v=o*d,x=c*h,w=c*d;t[0]=h*f,t[4]=w-_*m,t[8]=x*m+v,t[1]=m,t[5]=o*f,t[9]=-c*f,t[2]=-d*f,t[6]=v*m+x,t[10]=_-w*m}else if(e.order==="XZY"){const _=o*h,v=o*d,x=c*h,w=c*d;t[0]=h*f,t[4]=-m,t[8]=d*f,t[1]=_*m+w,t[5]=o*f,t[9]=v*m-x,t[2]=x*m-v,t[6]=c*f,t[10]=w*m+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ky,e,By)}lookAt(e,t,n){const r=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Zi.crossVectors(n,Xn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Zi.crossVectors(n,Xn)),Zi.normalize(),Ca.crossVectors(Xn,Zi),r[0]=Zi.x,r[4]=Ca.x,r[8]=Xn.x,r[1]=Zi.y,r[5]=Ca.y,r[9]=Xn.y,r[2]=Zi.z,r[6]=Ca.z,r[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],c=n[4],h=n[8],d=n[12],f=n[1],m=n[5],_=n[9],v=n[13],x=n[2],w=n[6],g=n[10],b=n[14],I=n[3],F=n[7],D=n[11],U=n[15],A=r[0],M=r[4],C=r[8],H=r[12],N=r[1],q=r[5],Y=r[9],ie=r[13],B=r[2],ne=r[6],oe=r[10],re=r[14],Se=r[3],ce=r[7],de=r[11],ve=r[15];return s[0]=o*A+c*N+h*B+d*Se,s[4]=o*M+c*q+h*ne+d*ce,s[8]=o*C+c*Y+h*oe+d*de,s[12]=o*H+c*ie+h*re+d*ve,s[1]=f*A+m*N+_*B+v*Se,s[5]=f*M+m*q+_*ne+v*ce,s[9]=f*C+m*Y+_*oe+v*de,s[13]=f*H+m*ie+_*re+v*ve,s[2]=x*A+w*N+g*B+b*Se,s[6]=x*M+w*q+g*ne+b*ce,s[10]=x*C+w*Y+g*oe+b*de,s[14]=x*H+w*ie+g*re+b*ve,s[3]=I*A+F*N+D*B+U*Se,s[7]=I*M+F*q+D*ne+U*ce,s[11]=I*C+F*Y+D*oe+U*de,s[15]=I*H+F*ie+D*re+U*ve,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],c=e[5],h=e[9],d=e[13],f=e[2],m=e[6],_=e[10],v=e[14],x=e[3],w=e[7],g=e[11],b=e[15],I=h*v-d*_,F=c*v-d*m,D=c*_-h*m,U=o*v-d*f,A=o*_-h*f,M=o*m-c*f;return t*(w*I-g*F+b*D)-n*(x*I-g*U+b*A)+r*(x*F-w*U+b*M)-s*(x*D-w*A+g*M)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],c=e[9],h=e[2],d=e[6],f=e[10];return t*(o*f-c*d)-n*(s*f-c*h)+r*(s*d-o*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],h=e[6],d=e[7],f=e[8],m=e[9],_=e[10],v=e[11],x=e[12],w=e[13],g=e[14],b=e[15],I=t*c-n*o,F=t*h-r*o,D=t*d-s*o,U=n*h-r*c,A=n*d-s*c,M=r*d-s*h,C=f*w-m*x,H=f*g-_*x,N=f*b-v*x,q=m*g-_*w,Y=m*b-v*w,ie=_*b-v*g,B=I*ie-F*Y+D*q+U*N-A*H+M*C;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ne=1/B;return e[0]=(c*ie-h*Y+d*q)*ne,e[1]=(r*Y-n*ie-s*q)*ne,e[2]=(w*M-g*A+b*U)*ne,e[3]=(_*A-m*M-v*U)*ne,e[4]=(h*N-o*ie-d*H)*ne,e[5]=(t*ie-r*N+s*H)*ne,e[6]=(g*D-x*M-b*F)*ne,e[7]=(f*M-_*D+v*F)*ne,e[8]=(o*Y-c*N+d*C)*ne,e[9]=(n*N-t*Y-s*C)*ne,e[10]=(x*A-w*D+b*I)*ne,e[11]=(m*D-f*A-v*I)*ne,e[12]=(c*H-o*q-h*C)*ne,e[13]=(t*q-n*H+r*C)*ne,e[14]=(w*F-x*U-g*I)*ne,e[15]=(f*U-m*F+_*I)*ne,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,c=e.y,h=e.z,d=s*o,f=s*c;return this.set(d*o+n,d*c-r*h,d*h+r*c,0,d*c+r*h,f*c+n,f*h-r*o,0,d*h-r*c,f*h+r*o,s*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,c=t._z,h=t._w,d=s+s,f=o+o,m=c+c,_=s*d,v=s*f,x=s*m,w=o*f,g=o*m,b=c*m,I=h*d,F=h*f,D=h*m,U=n.x,A=n.y,M=n.z;return r[0]=(1-(w+b))*U,r[1]=(v+D)*U,r[2]=(x-F)*U,r[3]=0,r[4]=(v-D)*A,r[5]=(1-(_+b))*A,r[6]=(g+I)*A,r[7]=0,r[8]=(x+F)*M,r[9]=(g-I)*M,r[10]=(1-(_+w))*M,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=Gr.set(r[0],r[1],r[2]).length();const c=Gr.set(r[4],r[5],r[6]).length(),h=Gr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),si.copy(this);const d=1/o,f=1/c,m=1/h;return si.elements[0]*=d,si.elements[1]*=d,si.elements[2]*=d,si.elements[4]*=f,si.elements[5]*=f,si.elements[6]*=f,si.elements[8]*=m,si.elements[9]*=m,si.elements[10]*=m,t.setFromRotationMatrix(si),n.x=o,n.y=c,n.z=h,this}makePerspective(e,t,n,r,s,o,c=ui,h=!1){const d=this.elements,f=2*s/(t-e),m=2*s/(n-r),_=(t+e)/(t-e),v=(n+r)/(n-r);let x,w;if(h)x=s/(o-s),w=o*s/(o-s);else if(c===ui)x=-(o+s)/(o-s),w=-2*o*s/(o-s);else if(c===aa)x=-o/(o-s),w=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return d[0]=f,d[4]=0,d[8]=_,d[12]=0,d[1]=0,d[5]=m,d[9]=v,d[13]=0,d[2]=0,d[6]=0,d[10]=x,d[14]=w,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,n,r,s,o,c=ui,h=!1){const d=this.elements,f=2/(t-e),m=2/(n-r),_=-(t+e)/(t-e),v=-(n+r)/(n-r);let x,w;if(h)x=1/(o-s),w=o/(o-s);else if(c===ui)x=-2/(o-s),w=-(o+s)/(o-s);else if(c===aa)x=-1/(o-s),w=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return d[0]=f,d[4]=0,d[8]=0,d[12]=_,d[1]=0,d[5]=m,d[9]=0,d[13]=v,d[2]=0,d[6]=0,d[10]=x,d[14]=w,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Io.prototype.isMatrix4=!0;let Et=Io;const Gr=new K,si=new Et,ky=new K(0,0,0),By=new K(1,1,1),Zi=new K,Ca=new K,Xn=new K,Ph=new Et,Lh=new zt;class dr{constructor(e=0,t=0,n=0,r=dr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],c=r[8],h=r[1],d=r[5],f=r[9],m=r[2],_=r[6],v=r[10];switch(t){case"XYZ":this._y=Math.asin(Lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,v),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(_,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(c,v),this._z=Math.atan2(h,d)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-m,v),this._z=Math.atan2(-o,d)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-Lt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(_,v),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-o,d));break;case"YZX":this._z=Math.asin(Lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-f,d),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(c,v));break;case"XZY":this._z=Math.asin(-Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(_,d),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-f,v),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ph.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ph,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lh.setFromEuler(this),this.setFromQuaternion(Lh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}dr.DEFAULT_ORDER="XYZ";class If{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let zy=0;const Ih=new K,Vr=new zt,Ui=new Et,Pa=new K,Ls=new K,Hy=new K,Gy=new zt,Dh=new K(1,0,0),Nh=new K(0,1,0),Fh=new K(0,0,1),Uh={type:"added"},Vy={type:"removed"},Wr={type:"childadded",child:null},ll={type:"childremoved",child:null};class Qt extends pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zy++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qt.DEFAULT_UP.clone();const e=new K,t=new dr,n=new zt,r=new K(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Et},normalMatrix:{value:new wt}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=Qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new If,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vr.setFromAxisAngle(e,t),this.quaternion.multiply(Vr),this}rotateOnWorldAxis(e,t){return Vr.setFromAxisAngle(e,t),this.quaternion.premultiply(Vr),this}rotateX(e){return this.rotateOnAxis(Dh,e)}rotateY(e){return this.rotateOnAxis(Nh,e)}rotateZ(e){return this.rotateOnAxis(Fh,e)}translateOnAxis(e,t){return Ih.copy(e).applyQuaternion(this.quaternion),this.position.add(Ih.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dh,e)}translateY(e){return this.translateOnAxis(Nh,e)}translateZ(e){return this.translateOnAxis(Fh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pa.copy(e):Pa.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(Ls,Pa,this.up):Ui.lookAt(Pa,Ls,this.up),this.quaternion.setFromRotationMatrix(Ui),r&&(Ui.extractRotation(r.matrixWorld),Vr.setFromRotationMatrix(Ui),this.quaternion.premultiply(Vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uh),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null):Mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vy),ll.child=e,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uh),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,e,Hy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,Gy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(c,h){return c[h.uuid]===void 0&&(c[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const h=c.shapes;if(Array.isArray(h))for(let d=0,f=h.length;d<f;d++){const m=h[d];s(e.shapes,m)}else s(e.shapes,h)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let h=0,d=this.material.length;h<d;h++)c.push(s(e.materials,this.material[h]));r.material=c}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){const h=this.animations[c];r.animations.push(s(e.animations,h))}}if(t){const c=o(e.geometries),h=o(e.materials),d=o(e.textures),f=o(e.images),m=o(e.shapes),_=o(e.skeletons),v=o(e.animations),x=o(e.nodes);c.length>0&&(n.geometries=c),h.length>0&&(n.materials=h),d.length>0&&(n.textures=d),f.length>0&&(n.images=f),m.length>0&&(n.shapes=m),_.length>0&&(n.skeletons=_),v.length>0&&(n.animations=v),x.length>0&&(n.nodes=x)}return n.object=r,n;function o(c){const h=[];for(const d in c){const f=c[d];delete f.metadata,h.push(f)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Qt.DEFAULT_UP=new K(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class hi extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Wy={type:"move"};class cl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const c=this._targetRay,h=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){o=!0;for(const w of e.hand.values()){const g=t.getJointPose(w,n),b=this._getHandJoint(d,w);g!==null&&(b.matrix.fromArray(g.transform.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale),b.matrixWorldNeedsUpdate=!0,b.jointRadius=g.radius),b.visible=g!==null}const f=d.joints["index-finger-tip"],m=d.joints["thumb-tip"],_=f.position.distanceTo(m.position),v=.02,x=.005;d.inputState.pinching&&_>v+x?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&_<=v-x&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Wy)))}return c!==null&&(c.visible=r!==null),h!==null&&(h.visible=s!==null),d!==null&&(d.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new hi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},La={h:0,s:0,l:0};function ul(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class vt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Nt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Nt.workingColorSpace){if(e=Zc(e,1),t=Lt(t,0,1),n=Lt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=ul(o,s,e+1/3),this.g=ul(o,s,e),this.b=ul(o,s,e-1/3)}return Nt.colorSpaceToWorking(this,r),this}setStyle(e,t=hn){function n(s){s!==void 0&&parseFloat(s)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],c=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ft("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){const n=Df[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return Nt.workingToColorSpace(An.copy(this),e),Math.round(Lt(An.r*255,0,255))*65536+Math.round(Lt(An.g*255,0,255))*256+Math.round(Lt(An.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(An.copy(this),t);const n=An.r,r=An.g,s=An.b,o=Math.max(n,r,s),c=Math.min(n,r,s);let h,d;const f=(c+o)/2;if(c===o)h=0,d=0;else{const m=o-c;switch(d=f<=.5?m/(o+c):m/(2-o-c),o){case n:h=(r-s)/m+(r<s?6:0);break;case r:h=(s-n)/m+2;break;case s:h=(n-r)/m+4;break}h/=6}return e.h=h,e.s=d,e.l=f,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=hn){Nt.workingToColorSpace(An.copy(this),e);const t=An.r,n=An.g,r=An.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(La);const n=Qs(Ji.h,La.h,t),r=Qs(Ji.s,La.s,t),s=Qs(Ji.l,La.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new vt;vt.NAMES=Df;class Xy extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dr,this.environmentIntensity=1,this.environmentRotation=new dr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ai=new K,Oi=new K,hl=new K,ki=new K,Xr=new K,jr=new K,Oh=new K,dl=new K,fl=new K,pl=new K,ml=new Kt,_l=new Kt,gl=new Kt;class li{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ai.subVectors(e,t),r.cross(ai);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ai.subVectors(r,t),Oi.subVectors(n,t),hl.subVectors(e,t);const o=ai.dot(ai),c=ai.dot(Oi),h=ai.dot(hl),d=Oi.dot(Oi),f=Oi.dot(hl),m=o*d-c*c;if(m===0)return s.set(0,0,0),null;const _=1/m,v=(d*h-c*f)*_,x=(o*f-c*h)*_;return s.set(1-v-x,x,v)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,n,r,s,o,c,h){return this.getBarycoord(e,t,n,r,ki)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,ki.x),h.addScaledVector(o,ki.y),h.addScaledVector(c,ki.z),h)}static getInterpolatedAttribute(e,t,n,r,s,o){return ml.setScalar(0),_l.setScalar(0),gl.setScalar(0),ml.fromBufferAttribute(e,t),_l.fromBufferAttribute(e,n),gl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ml,s.x),o.addScaledVector(_l,s.y),o.addScaledVector(gl,s.z),o}static isFrontFacing(e,t,n,r){return ai.subVectors(n,t),Oi.subVectors(e,t),ai.cross(Oi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),ai.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return li.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return li.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,c;Xr.subVectors(r,n),jr.subVectors(s,n),dl.subVectors(e,n);const h=Xr.dot(dl),d=jr.dot(dl);if(h<=0&&d<=0)return t.copy(n);fl.subVectors(e,r);const f=Xr.dot(fl),m=jr.dot(fl);if(f>=0&&m<=f)return t.copy(r);const _=h*m-f*d;if(_<=0&&h>=0&&f<=0&&h-f>0)return o=h/(h-f),t.copy(n).addScaledVector(Xr,o);pl.subVectors(e,s);const v=Xr.dot(pl),x=jr.dot(pl);if(x>=0&&v<=x)return t.copy(s);const w=v*d-h*x;if(w<=0&&d>=0&&x<=0)return c=d/(d-x),t.copy(n).addScaledVector(jr,c);const g=f*x-v*m;if(g<=0&&m-f>=0&&v-x>=0)return Oh.subVectors(s,r),c=(m-f)/(m-f+(v-x)),t.copy(r).addScaledVector(Oh,c);const b=1/(g+w+_);return o=w*b,c=_*b,t.copy(n).addScaledVector(Xr,o).addScaledVector(jr,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Li{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,c=s.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,oi):oi.fromBufferAttribute(s,o),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ia.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ia.copy(n.boundingBox)),Ia.applyMatrix4(e.matrixWorld),this.union(Ia)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Is),Da.subVectors(this.max,Is),qr.subVectors(e.a,Is),Yr.subVectors(e.b,Is),Kr.subVectors(e.c,Is),Qi.subVectors(Yr,qr),er.subVectors(Kr,Yr),Tr.subVectors(qr,Kr);let t=[0,-Qi.z,Qi.y,0,-er.z,er.y,0,-Tr.z,Tr.y,Qi.z,0,-Qi.x,er.z,0,-er.x,Tr.z,0,-Tr.x,-Qi.y,Qi.x,0,-er.y,er.x,0,-Tr.y,Tr.x,0];return!vl(t,qr,Yr,Kr,Da)||(t=[1,0,0,0,1,0,0,0,1],!vl(t,qr,Yr,Kr,Da))?!1:(Na.crossVectors(Qi,er),t=[Na.x,Na.y,Na.z],vl(t,qr,Yr,Kr,Da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Bi=[new K,new K,new K,new K,new K,new K,new K,new K],oi=new K,Ia=new Li,qr=new K,Yr=new K,Kr=new K,Qi=new K,er=new K,Tr=new K,Is=new K,Da=new K,Na=new K,Ar=new K;function vl(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ar.fromArray(i,s);const c=r.x*Math.abs(Ar.x)+r.y*Math.abs(Ar.y)+r.z*Math.abs(Ar.z),h=e.dot(Ar),d=t.dot(Ar),f=n.dot(Ar);if(Math.max(-Math.max(h,d,f),Math.min(h,d,f))>c)return!1}return!0}const on=new K,Fa=new bt;let jy=0;class ni extends pr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rf,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=e!==void 0?No(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fa.fromBufferAttribute(this,t),Fa.applyMatrix3(e),this.setXY(t,Fa.x,Fa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qc(e,this.array)}}class Nf extends ni{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ff extends ni{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class rn extends ni{constructor(e,t,n){super(new Float32Array(e),t,n)}}const qy=new Li,Ds=new K,yl=new K;class Ii{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):qy.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ds.subVectors(e,this.center);const t=Ds.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ds,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ds.copy(e.center).add(yl)),this.expandByPoint(Ds.copy(e.center).sub(yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Yy=0;const Jn=new Et,bl=new Qt,$r=new K,jn=new Li,Ns=new Li,gn=new K;class kn extends pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yy++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dy(e)?Ff:Nf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new wt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return bl.lookAt(e),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rn(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];jn.setFromBufferAttribute(s),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){const n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const c=t[s];Ns.setFromBufferAttribute(c),this.morphTargetsRelative?(gn.addVectors(jn.min,Ns.min),jn.expandByPoint(gn),gn.addVectors(jn.max,Ns.max),jn.expandByPoint(gn)):(jn.expandByPoint(Ns.min),jn.expandByPoint(Ns.max))}jn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)gn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(gn));if(t)for(let s=0,o=t.length;s<o;s++){const c=t[s],h=this.morphTargetsRelative;for(let d=0,f=c.count;d<f;d++)gn.fromBufferAttribute(c,d),h&&($r.fromBufferAttribute(e,d),gn.add($r)),r=Math.max(r,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ni(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const c=[],h=[],d=new Uint8Array(n.count);for(let H=0;H<n.count;H++)c[H]=new K,h[H]=new K;const f=new K,m=new K,_=new K,v=new bt,x=new bt,w=new bt,g=new K,b=new K;function I(H,N,q){d[H]=d[N]=d[q]=1,f.fromBufferAttribute(n,H),m.fromBufferAttribute(n,N),_.fromBufferAttribute(n,q),v.fromBufferAttribute(s,H),x.fromBufferAttribute(s,N),w.fromBufferAttribute(s,q),m.sub(f),_.sub(f),x.sub(v),w.sub(v);const Y=1/(x.x*w.y-w.x*x.y);isFinite(Y)&&(g.copy(m).multiplyScalar(w.y).addScaledVector(_,-x.y).multiplyScalar(Y),b.copy(_).multiplyScalar(x.x).addScaledVector(m,-w.x).multiplyScalar(Y),c[H].add(g),c[N].add(g),c[q].add(g),h[H].add(b),h[N].add(b),h[q].add(b))}let F=this.groups;F.length===0&&(F=[{start:0,count:e.count}]);for(let H=0,N=F.length;H<N;++H){const q=F[H],Y=q.start,ie=q.count;for(let B=Y,ne=Y+ie;B<ne;B+=3)I(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const D=new K,U=new K,A=new K,M=new K;function C(H){A.fromBufferAttribute(r,H),M.copy(A);const N=c[H];D.copy(N),D.sub(A.multiplyScalar(A.dot(N))).normalize(),U.crossVectors(M,N);const Y=U.dot(h[H])<0?-1:1;o.setXYZW(H,D.x,D.y,D.z,Y)}for(let H=0,N=n.count;H<N;++H)d[H]&&C(H);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ni(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let _=0,v=n.count;_<v;_++)n.setXYZ(_,0,0,0);const r=new K,s=new K,o=new K,c=new K,h=new K,d=new K,f=new K,m=new K;if(e)for(let _=0,v=e.count;_<v;_+=3){const x=e.getX(_+0),w=e.getX(_+1),g=e.getX(_+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,w),o.fromBufferAttribute(t,g),f.subVectors(o,s),m.subVectors(r,s),f.cross(m),c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,g),c.add(f),h.add(f),d.add(f),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(w,h.x,h.y,h.z),n.setXYZ(g,d.x,d.y,d.z)}else for(let _=0,v=t.count;_<v;_+=3)r.fromBufferAttribute(t,_+0),s.fromBufferAttribute(t,_+1),o.fromBufferAttribute(t,_+2),f.subVectors(o,s),m.subVectors(r,s),f.cross(m),n.setXYZ(_+0,f.x,f.y,f.z),n.setXYZ(_+1,f.x,f.y,f.z),n.setXYZ(_+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(c,h){const d=c.array,f=c.itemSize,m=c.normalized,_=new d.constructor(h.length*f);let v=0,x=0;for(let w=0,g=h.length;w<g;w++){c.isInterleavedBufferAttribute?v=h[w]*c.data.stride+c.offset:v=h[w]*f;for(let b=0;b<f;b++)_[x++]=d[v++]}return new ni(_,f,m)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new kn,n=this.index.array,r=this.attributes;for(const c in r){const h=r[c],d=e(h,n);t.setAttribute(c,d)}const s=this.morphAttributes;for(const c in s){const h=[],d=s[c];for(let f=0,m=d.length;f<m;f++){const _=d[f],v=e(_,n);h.push(v)}t.morphAttributes[c]=h}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const h=this.parameters;for(const d in h)h[d]!==void 0&&(e[d]=h[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const h in n){const d=n[h];e.data.attributes[h]=d.toJSON(e.data)}const r={};let s=!1;for(const h in this.morphAttributes){const d=this.morphAttributes[h],f=[];for(let m=0,_=d.length;m<_;m++){const v=d[m];f.push(v.toJSON(e.data))}f.length>0&&(r[h]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const d in r){const f=r[d];this.setAttribute(d,f.clone(t))}const s=e.morphAttributes;for(const d in s){const f=[],m=s[d];for(let _=0,v=m.length;_<v;_++)f.push(m[_].clone(t));this.morphAttributes[d]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let d=0,f=o.length;d<f;d++){const m=o[d];this.addGroup(m.start,m.count,m.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ky{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Rf,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=kh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=kh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function kh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Pi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Ln=new K;class tu{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?No(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Mo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new ni(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new tu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Mo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jc(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qc(e,this.data.array)}}const xl=new K,$y=new K,Zy=new wt;class Vi{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=xl.subVectors(n,t).cross($y.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(xl),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Zy.getNormalMatrix(e),r=this.coplanarPoint(xl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Jy=0;class Ai extends pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jy++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=Zs,this.side=ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=of,this.blendDst=lf,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=ta,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ay,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=il,this.stencilZFail=il,this.stencilZPass=il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ft(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const c in s){const h=s[c];delete h.metadata,o.push(h)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new vt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Vi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const zi=new K,Sl=new K,Ua=new K,Oa=new K;class da{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Sl.copy(e).add(t).multiplyScalar(.5),Ua.copy(t).sub(e).normalize(),Oa.copy(this.origin).sub(Sl);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Ua),c=Oa.dot(this.direction),h=-Oa.dot(Ua),d=Oa.lengthSq(),f=Math.abs(1-o*o);let m,_,v,x;if(f>0)if(m=o*h-c,_=o*c-h,x=s*f,m>=0)if(_>=-x)if(_<=x){const w=1/f;m*=w,_*=w,v=m*(m+o*_+2*c)+_*(o*m+_+2*h)+d}else _=s,m=Math.max(0,-(o*_+c)),v=-m*m+_*(_+2*h)+d;else _=-s,m=Math.max(0,-(o*_+c)),v=-m*m+_*(_+2*h)+d;else _<=-x?(m=Math.max(0,-(-o*s+c)),_=m>0?-s:Math.min(Math.max(-s,-h),s),v=-m*m+_*(_+2*h)+d):_<=x?(m=0,_=Math.min(Math.max(-s,-h),s),v=_*(_+2*h)+d):(m=Math.max(0,-(o*s+c)),_=m>0?s:Math.min(Math.max(-s,-h),s),v=-m*m+_*(_+2*h)+d);else _=o>0?-s:s,m=Math.max(0,-(o*_+c)),v=-m*m+_*(_+2*h)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(Sl).addScaledVector(Ua,_),v}intersectSphere(e,t){if(e.radius<0)return null;zi.subVectors(e.center,this.origin);const n=zi.dot(this.direction),r=zi.dot(zi)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),c=n-o,h=n+o;return h<0?null:c<0?this.at(h,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,c,h;const d=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,_=this.origin;return d>=0?(n=(e.min.x-_.x)*d,r=(e.max.x-_.x)*d):(n=(e.max.x-_.x)*d,r=(e.min.x-_.x)*d),f>=0?(s=(e.min.y-_.y)*f,o=(e.max.y-_.y)*f):(s=(e.max.y-_.y)*f,o=(e.min.y-_.y)*f),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),m>=0?(c=(e.min.z-_.z)*m,h=(e.max.z-_.z)*m):(c=(e.max.z-_.z)*m,h=(e.min.z-_.z)*m),n>h||c>r)||((c>n||n!==n)&&(n=c),(h<r||r!==r)&&(r=h),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,n,r,s){const o=this.origin,c=this.direction,h=c.x,d=c.y,f=c.z,m=e.x-o.x,_=e.y-o.y,v=e.z-o.z,x=t.x-o.x,w=t.y-o.y,g=t.z-o.z,b=n.x-o.x,I=n.y-o.y,F=n.z-o.z,D=Math.abs(h),U=Math.abs(d),A=Math.abs(f);let M,C,H,N,q,Y,ie,B,ne,oe,re,Se;if(D>=U&&D>=A?(H=h,Y=m,ne=x,Se=b,h>=0?(M=d,C=f,N=_,q=v,ie=w,B=g,oe=I,re=F):(M=f,C=d,N=v,q=_,ie=g,B=w,oe=F,re=I)):U>=A?(H=d,Y=_,ne=w,Se=I,d>=0?(M=f,C=h,N=v,q=m,ie=g,B=x,oe=F,re=b):(M=h,C=f,N=m,q=v,ie=x,B=g,oe=b,re=F)):(H=f,Y=v,ne=g,Se=F,f>=0?(M=h,C=d,N=m,q=_,ie=x,B=w,oe=b,re=I):(M=d,C=h,N=_,q=m,ie=w,B=x,oe=I,re=b)),H===0)return null;const ce=M/H,de=C/H,ve=1/H,Ye=N-ce*Y,rt=q-de*Y,ee=ie-ce*ne,xe=B-de*ne,ze=oe-ce*Se,et=re-de*Se,le=ze*xe-et*ee,Le=Ye*et-rt*ze,Ft=ee*rt-xe*Ye;if(r){if(le<0||Le<0||Ft<0)return null}else if((le<0||Le<0||Ft<0)&&(le>0||Le>0||Ft>0))return null;const lt=le+Le+Ft;if(lt===0)return null;const nt=ve*(le*Y+Le*ne+Ft*Se);return(lt>0?nt<0:nt>0)?null:this.at(nt/lt,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class cr extends Ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.combine=cf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Bh=new Et,Rr=new da,ka=new Ii,zh=new K,Ba=new K,za=new K,Ha=new K,Ml=new K,Ga=new K,Hh=new K,Va=new K;class Zn extends Qt{constructor(e=new kn,t=new cr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const c=this.morphTargetInfluences;if(s&&c){Ga.set(0,0,0);for(let h=0,d=s.length;h<d;h++){const f=c[h],m=s[h];f!==0&&(Ml.fromBufferAttribute(m,e),o?Ga.addScaledVector(Ml,f):Ga.addScaledVector(Ml.sub(t),f))}t.add(Ga)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),Rr.copy(e.ray).recast(e.near),!(ka.containsPoint(Rr.origin)===!1&&(Rr.intersectSphere(ka,zh)===null||Rr.origin.distanceToSquared(zh)>(e.far-e.near)**2))&&(Bh.copy(s).invert(),Rr.copy(e.ray).applyMatrix4(Bh),!(n.boundingBox!==null&&Rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Rr)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,c=s.index,h=s.attributes.position,d=s.attributes.uv,f=s.attributes.uv1,m=s.attributes.normal,_=s.groups,v=s.drawRange;if(c!==null)if(Array.isArray(o))for(let x=0,w=_.length;x<w;x++){const g=_[x],b=o[g.materialIndex],I=Math.max(g.start,v.start),F=Math.min(c.count,Math.min(g.start+g.count,v.start+v.count));for(let D=I,U=F;D<U;D+=3){const A=c.getX(D),M=c.getX(D+1),C=c.getX(D+2);r=Wa(this,b,e,n,d,f,m,A,M,C),r&&(r.faceIndex=Math.floor(D/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const x=Math.max(0,v.start),w=Math.min(c.count,v.start+v.count);for(let g=x,b=w;g<b;g+=3){const I=c.getX(g),F=c.getX(g+1),D=c.getX(g+2);r=Wa(this,o,e,n,d,f,m,I,F,D),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(h!==void 0)if(Array.isArray(o))for(let x=0,w=_.length;x<w;x++){const g=_[x],b=o[g.materialIndex],I=Math.max(g.start,v.start),F=Math.min(h.count,Math.min(g.start+g.count,v.start+v.count));for(let D=I,U=F;D<U;D+=3){const A=D,M=D+1,C=D+2;r=Wa(this,b,e,n,d,f,m,A,M,C),r&&(r.faceIndex=Math.floor(D/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const x=Math.max(0,v.start),w=Math.min(h.count,v.start+v.count);for(let g=x,b=w;g<b;g+=3){const I=g,F=g+1,D=g+2;r=Wa(this,o,e,n,d,f,m,I,F,D),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function Qy(i,e,t,n,r,s,o,c){let h;if(e.side===Wn?h=n.intersectTriangle(o,s,r,!0,c):h=n.intersectTriangle(r,s,o,e.side===ur,c),h===null)return null;Va.copy(c),Va.applyMatrix4(i.matrixWorld);const d=t.ray.origin.distanceTo(Va);return d<t.near||d>t.far?null:{distance:d,point:Va.clone(),object:i}}function Wa(i,e,t,n,r,s,o,c,h,d){i.getVertexPosition(c,Ba),i.getVertexPosition(h,za),i.getVertexPosition(d,Ha);const f=Qy(i,e,t,n,Ba,za,Ha,Hh);if(f){const m=new K;li.getBarycoord(Hh,Ba,za,Ha,m),r&&(f.uv=li.getInterpolatedAttribute(r,c,h,d,m,new bt)),s&&(f.uv1=li.getInterpolatedAttribute(s,c,h,d,m,new bt)),o&&(f.normal=li.getInterpolatedAttribute(o,c,h,d,m,new K),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const _={a:c,b:h,c:d,normal:new K,materialIndex:0};li.getNormal(Ba,za,Ha,_.normal),f.face=_,f.barycoord=m}return f}const Fs=new Kt,Gh=new Kt,Vh=new Kt,eb=new Kt,Wh=new Et,Xa=new K,El=new Ii,Xh=new Et,wl=new da;class tb extends Zn{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yh,this.bindMatrix=new Et,this.bindMatrixInverse=new Et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Li),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xa),this.boundingBox.expandByPoint(Xa)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ii),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xa),this.boundingSphere.expandByPoint(Xa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),El.copy(this.boundingSphere),El.applyMatrix4(r),e.ray.intersectsSphere(El)!==!1&&(Xh.copy(r).invert(),wl.copy(e.ray).applyMatrix4(Xh),!(this.boundingBox!==null&&wl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,wl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Kt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===yh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ty?this.bindMatrixInverse.copy(this.bindMatrix).invert():ft("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,r=this.geometry;Gh.fromBufferAttribute(r.attributes.skinIndex,e),Vh.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Fs.copy(t),t.set(0,0,0,0)):(Fs.set(t.x,t.y,t.z,1),t.set(0,0,0)),Fs.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){const o=Vh.getComponent(s);if(o!==0){const c=Gh.getComponent(s);Wh.multiplyMatrices(n.bones[c].matrixWorld,n.boneInverses[c]),t.addScaledVector(eb.copy(Fs).applyMatrix4(Wh),o)}}return t.isVector4&&(t.w=Fs.w),t.applyMatrix4(this.bindMatrixInverse)}}class Uf extends Qt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class nu extends vn{constructor(e=null,t=1,n=1,r,s,o,c,h,d=dn,f=dn,m,_){super(null,o,c,h,d,f,r,s,m,_),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const jh=new Et,nb=new Et;class iu{constructor(e=[],t=[]){this.uuid=Pi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ft("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Et;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const c=e[s]?e[s].matrixWorld:nb;jh.multiplyMatrices(c,t[s]),jh.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new iu(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new nu(t,e,e,ci,ti);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){const s=e.bones[n];let o=t[s];o===void 0&&(ft("Skeleton: No bone found with UUID:",s),o=new Uf),this.bones.push(o),this.boneInverses.push(new Et().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const o=t[r];e.bones.push(o.uuid);const c=n[r];e.boneInverses.push(c.toArray())}return e}}class wo extends ni{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Zr=new Et,qh=new Et,ja=[],Yh=new Li,ib=new Et,Us=new Zn,Os=new Ii;class rb extends Zn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,ib)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zr),Yh.copy(e.boundingBox).applyMatrix4(Zr),this.boundingBox.union(Yh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zr),Os.copy(e.boundingSphere).applyMatrix4(Zr),this.boundingSphere.union(Os)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let c=0;c<n.length;c++)n[c]=r[o+c]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Us.geometry=this.geometry,Us.material=this.material,Us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Os.copy(this.boundingSphere),Os.applyMatrix4(n),e.ray.intersectsSphere(Os)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Zr),qh.multiplyMatrices(n,Zr),Us.matrixWorld=qh,Us.raycast(e,ja);for(let o=0,c=ja.length;o<c;o++){const h=ja[o];h.instanceId=s,h.object=this,t.push(h)}ja.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new wo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new nu(new Float32Array(r*this.count),r,this.count,qc,ti));const s=this.morphTexture.source.data.data;let o=0;for(let d=0;d<n.length;d++)o+=n[d];const c=this.geometry.morphTargetsRelative?1:1-o,h=r*e;return s[h]=c,s.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Cr=new Ii,sb=new bt(.5,.5),qa=new K;class la{constructor(e=new Vi,t=new Vi,n=new Vi,r=new Vi,s=new Vi,o=new Vi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(r),c[4].copy(s),c[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ui,n=!1){const r=this.planes,s=e.elements,o=s[0],c=s[1],h=s[2],d=s[3],f=s[4],m=s[5],_=s[6],v=s[7],x=s[8],w=s[9],g=s[10],b=s[11],I=s[12],F=s[13],D=s[14],U=s[15];if(r[0].setComponents(d-o,v-f,b-x,U-I).normalize(),r[1].setComponents(d+o,v+f,b+x,U+I).normalize(),r[2].setComponents(d+c,v+m,b+w,U+F).normalize(),r[3].setComponents(d-c,v-m,b-w,U-F).normalize(),n)r[4].setComponents(h,_,g,D).normalize(),r[5].setComponents(d-h,v-_,b-g,U-D).normalize();else if(r[4].setComponents(d-h,v-_,b-g,U-D).normalize(),t===ui)r[5].setComponents(d+h,v+_,b+g,U+D).normalize();else if(t===aa)r[5].setComponents(h,_,g,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cr)}intersectsSprite(e){Cr.center.set(0,0,0);const t=sb.distanceTo(e.center);return Cr.radius=.7071067811865476+t,Cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cr)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(qa.x=r.normal.x>0?e.max.x:e.min.x,qa.y=r.normal.y>0?e.max.y:e.min.y,qa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(qa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Kh=new Et;class ru{constructor(){this.coordinateSystem=ui,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Kh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new la),n[r].setFromProjectionMatrix(Kh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new la),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new ru().copy(this)}}class Of extends Ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const To=new K,Ao=new K,$h=new Et,ks=new da,Ya=new Ii,Tl=new K,Zh=new K;class su extends Qt{constructor(e=new kn,t=new Of){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)To.fromBufferAttribute(t,r-1),Ao.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=To.distanceTo(Ao);e.setAttribute("lineDistance",new rn(n,1))}else ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),Ya.radius+=s,e.ray.intersectsSphere(Ya)===!1)return;$h.copy(r).invert(),ks.copy(e.ray).applyMatrix4($h);const c=s/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,d=this.isLineSegments?2:1,f=n.index,_=n.attributes.position;if(f!==null){const v=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count);for(let w=v,g=x-1;w<g;w+=d){const b=f.getX(w),I=f.getX(w+1),F=Ka(this,e,ks,h,b,I,w);F&&t.push(F)}if(this.isLineLoop){const w=f.getX(x-1),g=f.getX(v),b=Ka(this,e,ks,h,w,g,x-1);b&&t.push(b)}}else{const v=Math.max(0,o.start),x=Math.min(_.count,o.start+o.count);for(let w=v,g=x-1;w<g;w+=d){const b=Ka(this,e,ks,h,w,w+1,w);b&&t.push(b)}if(this.isLineLoop){const w=Ka(this,e,ks,h,x-1,v,x-1);w&&t.push(w)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}}function Ka(i,e,t,n,r,s,o){const c=i.geometry.attributes.position;if(To.fromBufferAttribute(c,r),Ao.fromBufferAttribute(c,s),t.distanceSqToSegment(To,Ao,Tl,Zh)>n)return;Tl.applyMatrix4(i.matrixWorld);const d=e.ray.origin.distanceTo(Tl);if(!(d<e.near||d>e.far))return{distance:d,point:Zh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Jh=new K,Qh=new K;class ab extends su{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Jh.fromBufferAttribute(t,r),Qh.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Jh.distanceTo(Qh);e.setAttribute("lineDistance",new rn(n,1))}else ft("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ob extends su{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class kf extends Ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ed=new Et,Rc=new da,$a=new Ii,Za=new K;class lb extends Qt{constructor(e=new kn,t=new kf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),$a.radius+=s,e.ray.intersectsSphere($a)===!1)return;ed.copy(r).invert(),Rc.copy(e.ray).applyMatrix4(ed);const c=s/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,d=n.index,m=n.attributes.position;if(d!==null){const _=Math.max(0,o.start),v=Math.min(d.count,o.start+o.count);for(let x=_,w=v;x<w;x++){const g=d.getX(x);Za.fromBufferAttribute(m,g),td(Za,g,h,r,e,t,this)}}else{const _=Math.max(0,o.start),v=Math.min(m.count,o.start+o.count);for(let x=_,w=v;x<w;x++)Za.fromBufferAttribute(m,x),td(Za,x,h,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}}function td(i,e,t,n,r,s,o){const c=Rc.distanceSqToPoint(i);if(c<t){const h=new K;Rc.closestPointToPoint(i,h),h.applyMatrix4(n);const d=r.ray.origin.distanceTo(h);if(d<r.near||d>r.far)return;s.push({distance:d,distanceToRay:Math.sqrt(c),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Bf extends vn{constructor(e=[],t=us,n,r,s,o,c,h,d,f){super(e,t,n,r,s,o,c,h,d,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ps extends vn{constructor(e,t,n=Ri,r,s,o,c=dn,h=dn,d,f=hr,m=1){if(f!==hr&&f!==lr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:e,height:t,depth:m};super(_,r,s,o,c,h,f,n,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new eu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class zf extends ps{constructor(e,t=Ri,n=us,r,s,o=dn,c=dn,h,d=hr){const f={width:e,height:e,depth:1},m=[f,f,f,f,f,f];super(e,e,t,n,r,s,o,c,h,d),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Hf extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class gs extends kn{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const c=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const h=[],d=[],f=[],m=[];let _=0,v=0;x("z","y","x",-1,-1,n,t,e,o,s,0),x("z","y","x",1,-1,n,t,-e,o,s,1),x("x","z","y",1,1,e,n,t,r,o,2),x("x","z","y",1,-1,e,n,-t,r,o,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(h),this.setAttribute("position",new rn(d,3)),this.setAttribute("normal",new rn(f,3)),this.setAttribute("uv",new rn(m,2));function x(w,g,b,I,F,D,U,A,M,C,H){const N=D/M,q=U/C,Y=D/2,ie=U/2,B=A/2,ne=M+1,oe=C+1;let re=0,Se=0;const ce=new K;for(let de=0;de<oe;de++){const ve=de*q-ie;for(let Ye=0;Ye<ne;Ye++){const rt=Ye*N-Y;ce[w]=rt*I,ce[g]=ve*F,ce[b]=B,d.push(ce.x,ce.y,ce.z),ce[w]=0,ce[g]=0,ce[b]=A>0?1:-1,f.push(ce.x,ce.y,ce.z),m.push(Ye/M),m.push(1-de/C),re+=1}}for(let de=0;de<C;de++)for(let ve=0;ve<M;ve++){const Ye=_+ve+ne*de,rt=_+ve+ne*(de+1),ee=_+(ve+1)+ne*(de+1),xe=_+(ve+1)+ne*de;h.push(Ye,rt,xe),h.push(rt,ee,xe),Se+=6}c.addGroup(v,Se,H),v+=Se,_+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class au extends kn{constructor(e=1,t=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],c=[],h=[],d=[],f=t/2,m=Math.PI/2*e,_=t,v=2*m+_,x=n*2+s,w=r+1,g=new K,b=new K;for(let I=0;I<=x;I++){let F=0,D=0,U=0,A=0;if(I<=n){const H=I/n,N=H*Math.PI/2;D=-f-e*Math.cos(N),U=e*Math.sin(N),A=-e*Math.cos(N),F=H*m}else if(I<=n+s){const H=(I-n)/s;D=-f+H*t,U=e,A=0,F=m+H*_}else{const H=(I-n-s)/n,N=H*Math.PI/2;D=f+e*Math.sin(N),U=e*Math.cos(N),A=e*Math.sin(N),F=m+_+H*m}const M=Math.max(0,Math.min(1,F/v));let C=0;I===0?C=.5/r:I===x&&(C=-.5/r);for(let H=0;H<=r;H++){const N=H/r,q=N*Math.PI*2,Y=Math.sin(q),ie=Math.cos(q);b.x=-U*ie,b.y=D,b.z=U*Y,c.push(b.x,b.y,b.z),g.set(-U*ie,A,U*Y),g.normalize(),h.push(g.x,g.y,g.z),d.push(N+C,M)}if(I>0){const H=(I-1)*w;for(let N=0;N<r;N++){const q=H+N,Y=H+N+1,ie=I*w+N,B=I*w+N+1;o.push(q,Y,ie),o.push(Y,B,ie)}}}this.setIndex(o),this.setAttribute("position",new rn(c,3)),this.setAttribute("normal",new rn(h,3)),this.setAttribute("uv",new rn(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new au(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class ou extends kn{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,c=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:c,thetaLength:h};const d=this;r=Math.floor(r),s=Math.floor(s);const f=[],m=[],_=[],v=[];let x=0;const w=[],g=n/2;let b=0;I(),o===!1&&(e>0&&F(!0),t>0&&F(!1)),this.setIndex(f),this.setAttribute("position",new rn(m,3)),this.setAttribute("normal",new rn(_,3)),this.setAttribute("uv",new rn(v,2));function I(){const D=new K,U=new K;let A=0;const M=(t-e)/n;for(let C=0;C<=s;C++){const H=[],N=C/s,q=N*(t-e)+e;for(let Y=0;Y<=r;Y++){const ie=Y/r,B=ie*h+c,ne=Math.sin(B),oe=Math.cos(B);U.x=q*ne,U.y=-N*n+g,U.z=q*oe,m.push(U.x,U.y,U.z),D.set(ne,M,oe).normalize(),_.push(D.x,D.y,D.z),v.push(ie,1-N),H.push(x++)}w.push(H)}for(let C=0;C<r;C++)for(let H=0;H<s;H++){const N=w[H][C],q=w[H+1][C],Y=w[H+1][C+1],ie=w[H][C+1];(e>0||H!==0)&&(f.push(N,q,ie),A+=3),(t>0||H!==s-1)&&(f.push(q,Y,ie),A+=3)}d.addGroup(b,A,0),b+=A}function F(D){const U=x,A=new bt,M=new K;let C=0;const H=D===!0?e:t,N=D===!0?1:-1;for(let Y=1;Y<=r;Y++)m.push(0,g*N,0),_.push(0,N,0),v.push(.5,.5),x++;const q=x;for(let Y=0;Y<=r;Y++){const B=Y/r*h+c,ne=Math.cos(B),oe=Math.sin(B);M.x=H*oe,M.y=g*N,M.z=H*ne,m.push(M.x,M.y,M.z),_.push(0,N,0),A.x=ne*.5+.5,A.y=oe*.5*N+.5,v.push(A.x,A.y),x++}for(let Y=0;Y<r;Y++){const ie=U+Y,B=q+Y;D===!0?f.push(B,B+1,ie):f.push(B+1,B,ie),C+=3}d.addGroup(b,C,D===!0?1:2),b+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ou(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class vs extends kn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,c=Math.floor(n),h=Math.floor(r),d=c+1,f=h+1,m=e/c,_=t/h,v=[],x=[],w=[],g=[];for(let b=0;b<f;b++){const I=b*_-o;for(let F=0;F<d;F++){const D=F*m-s;x.push(D,-I,0),w.push(0,0,1),g.push(F/c),g.push(1-b/h)}}for(let b=0;b<h;b++)for(let I=0;I<c;I++){const F=I+d*b,D=I+d*(b+1),U=I+1+d*(b+1),A=I+1+d*b;v.push(F,D,A),v.push(D,U,A)}this.setIndex(v),this.setAttribute("position",new rn(x,3)),this.setAttribute("normal",new rn(w,3)),this.setAttribute("uv",new rn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vs(e.width,e.height,e.widthSegments,e.heightSegments)}}class lu extends kn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const h=Math.min(o+c,Math.PI);let d=0;const f=[],m=new K,_=new K,v=[],x=[],w=[],g=[];for(let b=0;b<=n;b++){const I=[],F=b/n,D=o+F*c,U=e*Math.cos(D),A=Math.sqrt(e*e-U*U);let M=0;b===0&&o===0?M=.5/t:b===n&&h===Math.PI&&(M=-.5/t);for(let C=0;C<=t;C++){const H=C/t,N=r+H*s;m.x=-A*Math.cos(N),m.y=U,m.z=A*Math.sin(N),x.push(m.x,m.y,m.z),_.copy(m).normalize(),w.push(_.x,_.y,_.z),g.push(H+M,1-F),I.push(d++)}f.push(I)}for(let b=0;b<n;b++)for(let I=0;I<t;I++){const F=f[b][I+1],D=f[b][I],U=f[b+1][I],A=f[b+1][I+1];(b!==0||o>0)&&v.push(F,D,A),(b!==n-1||h<Math.PI)&&v.push(D,U,A)}this.setIndex(v),this.setAttribute("position",new rn(x,3)),this.setAttribute("normal",new rn(w,3)),this.setAttribute("uv",new rn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lu(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function ms(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(nd(r))r.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(nd(r[0])){const s=[];for(let o=0,c=r.length;o<c;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function In(i){const e={};for(let t=0;t<i.length;t++){const n=ms(i[t]);for(const r in n)e[r]=n[r]}return e}function nd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cb(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}const ub={clone:ms,merge:In};var hb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,db=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Or extends Ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hb,this.fragmentShader=db,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=cb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new vt().setHex(r.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(r.value);break;case"v3":this.uniforms[n].value=new K().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Kt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new wt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Et().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class fb extends Or{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ls extends Ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ac,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fi extends ls{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return as('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){as('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class pb extends Ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ry,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class mb extends Ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function sr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qs(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function _b(i){function e(r,s){return i[r]-i[s]}const t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function id(i,e,t){const n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){const c=t[s]*e;for(let h=0;h!==e;++h)r[o++]=i[c+h]}return r}function gb(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}class ys{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<r)){for(let c=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(s=r,r=t[++n],e<r)break t}o=t.length;break n}if(!(e>=s)){const c=t[1];e<c&&(n=2,s=c);for(let h=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(r=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){const c=n+o>>>1;e<t[c]?o=c:n=c+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class vb extends ys{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xh,endingEnd:xh}}intervalChanged_(e,t,n){const r=this.parameterPositions;let s=e-2,o=e+1,c=r[s],h=r[o];if(c===void 0)switch(this.getSettings_().endingStart){case Sh:s=e,c=2*t-n;break;case Mh:s=r.length-2,c=t+r[s]-r[s+1];break;default:s=e,c=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Sh:o=e,h=2*n-t;break;case Mh:o=1,h=n+r[1]-r[0];break;default:o=e-1,h=t}const d=(n-t)*.5,f=this.valueSize;this._weightPrev=d/(t-c),this._weightNext=d/(h-n),this._offsetPrev=s*f,this._offsetNext=o*f}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=e*c,d=h-c,f=this._offsetPrev,m=this._offsetNext,_=this._weightPrev,v=this._weightNext,x=(n-t)/(r-t),w=x*x,g=w*x,b=-_*g+2*_*w-_*x,I=(1+_)*g+(-1.5-2*_)*w+(-.5+_)*x+1,F=(-1-v)*g+(1.5+v)*w+.5*x,D=v*g-v*w;for(let U=0;U!==c;++U)s[U]=b*o[f+U]+I*o[d+U]+F*o[h+U]+D*o[m+U];return s}}class yb extends ys{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=e*c,d=h-c,f=(n-t)/(r-t),m=1-f;for(let _=0;_!==c;++_)s[_]=o[d+_]*m+o[h+_]*f;return s}}class bb extends ys{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class xb extends ys{interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=e*c,d=h-c,f=this.inTangents,m=this.outTangents;if(!f||!m){const x=(n-t)/(r-t),w=1-x;for(let g=0;g!==c;++g)s[g]=o[d+g]*w+o[h+g]*x;return s}const _=c*2,v=e-1;for(let x=0;x!==c;++x){const w=o[d+x],g=o[h+x],b=v*_+x*2,I=m[b],F=m[b+1],D=e*_+x*2,U=f[D],A=f[D+1],M=Mb(n,t,I,U,r);s[x]=Vf(M,w,F,A,g)}return s}}function Vf(i,e,t,n,r){const s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function Sb(i,e,t,n,r){const s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function Mb(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){const c=Vf(s,e,t,n,r)-i;if(Math.abs(c)<1e-10)break;const h=Sb(s,e,t,n,r);if(Math.abs(h)<1e-10)break;s=Math.max(0,Math.min(1,s-c/h))}return s}class pi{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sr(t,this.TimeBufferType),this.values=sr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:sr(e.times,Array),values:sr(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),qs(e.settings)&&(n.settings={inTangents:sr(e.settings.inTangents,Array),outTangents:sr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bb(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yb(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vb(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new xb(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ra:t=this.InterpolantFactoryMethodDiscrete;break;case sa:t=this.InterpolantFactoryMethodLinear;break;case nl:t=this.InterpolantFactoryMethodSmooth;break;case bh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ft("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return sa;case this.InterpolantFactoryMethodSmooth:return nl;case this.InterpolantFactoryMethodBezier:return bh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;qs(this.settings)&&(rd(this.settings.inTangents,e),rd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;qs(this.settings)&&(sd(this.settings.inTangents,e),sd(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,r=n.length;let s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);const c=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*c,o*c)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Mt("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,r=this.values,s=n.length;s===0&&(Mt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==s;c++){const h=n[c];if(typeof h=="number"&&isNaN(h)){Mt("KeyframeTrack: Time is not a valid number.",this,c,h),e=!1;break}if(o!==null&&o>h){Mt("KeyframeTrack: Out of order keys.",this,c,h,o),e=!1;break}o=h}if(r!==void 0&&fy(r))for(let c=0,h=r.length;c!==h;++c){const d=r[c];if(isNaN(d)){Mt("KeyframeTrack: Value is not a valid number.",this,c,d),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===nl,s=e.length-1;let o=1;for(let c=1;c<s;++c){let h=!1;const d=e[c],f=e[c+1];if(d!==f&&(c!==1||d!==e[0]))if(r)h=!0;else{const m=c*n,_=m-n,v=m+n;for(let x=0;x!==n;++x){const w=t[m+x];if(w!==t[_+x]||w!==t[v+x]){h=!0;break}}}if(h){if(c!==o){e[o]=e[c];const m=c*n,_=o*n;for(let v=0;v!==n;++v)t[_+v]=t[m+v]}++o}}if(s>0){e[o]=e[s];for(let c=s*n,h=o*n,d=0;d!==n;++d)t[h+d]=t[c+d];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,qs(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}}function rd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function sd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=sa;class bs extends pi{constructor(e,t,n){super(e,t,n)}}bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=ra;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;class Wf extends pi{constructor(e,t,n,r){super(e,t,n,r)}}Wf.prototype.ValueTypeName="color";class ca extends pi{constructor(e,t,n,r){super(e,t,n,r)}}ca.prototype.ValueTypeName="number";class Eb extends ys{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=(n-t)/(r-t);let d=e*c;for(let f=d+c;d!==f;d+=4)zt.slerpFlat(s,0,o,d-c,o,d,h);return s}}class ua extends pi{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Eb(this.times,this.values,this.getValueSize(),e)}}ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;class xs extends pi{constructor(e,t,n){super(e,t,n)}}xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=ra;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;class Ro extends pi{constructor(e,t,n,r){super(e,t,n,r)}}Ro.prototype.ValueTypeName="vector";class wb{constructor(e="",t=-1,n=[],r=ny){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Pi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,c=n.length;o!==c;++o)t.push(Ab(n[o]).scale(r));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(pi.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){const s=t.length,o=[];for(let c=0;c<s;c++){let h=[],d=[];h.push((c+s-1)%s,c,(c+1)%s),d.push(0,1,0);const f=_b(h);h=id(h,1,f),d=id(d,1,f),!r&&h[0]===0&&(h.push(s),d.push(d[0])),o.push(new ca(".morphTargetInfluences["+t[c].name+"]",h,d).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const r={},s=/^([\w-]*?)([\d]+)$/;for(let c=0,h=e.length;c<h;c++){const d=e[c],f=d.name.match(s);if(f&&f.length>1){const m=f[1];let _=r[m];_||(r[m]=_=[]),_.push(d)}}const o=[];for(const c in r)o.push(this.CreateFromMorphTargetSequence(c,r[c],t,n));return o}resetDuration(){const e=this.tracks;let t=0;for(let n=0,r=e.length;n!==r;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Tb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ca;case"vector":case"vector2":case"vector3":case"vector4":return Ro;case"color":return Wf;case"quaternion":return ua;case"bool":case"boolean":return bs;case"string":return xs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Ab(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Tb(i.type);if(i.times===void 0){const n=[],r=[];gb(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),qs(i.settings)&&(t.settings={inTangents:sr(i.settings.inTangents,Float32Array),outTangents:sr(i.settings.outTangents,Float32Array)}),t}const Xi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(ad(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!ad(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ad(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Rb{constructor(e,t,n){const r=this;let s=!1,o=0,c=0,h;const d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){c++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,c),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,c),o===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),h?h(f):f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,m){return d.push(f,m),this},this.removeHandler=function(f){const m=d.indexOf(f);return m!==-1&&d.splice(m,2),this},this.getHandler=function(f){for(let m=0,_=d.length;m<_;m+=2){const v=d[m],x=d[m+1];if(v.global&&(v.lastIndex=0),v.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Cb=new Rb;class Ss{constructor(e){this.manager=e!==void 0?e:Cb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Ss.DEFAULT_MATERIAL_NAME="__DEFAULT";const Hi={};class Pb extends Error{constructor(e,t){super(e),this.response=t}}class Xf extends Ss{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Xi.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Hi[e]!==void 0){Hi[e].push({onLoad:t,onProgress:n,onError:r});return}Hi[e]=[],Hi[e].push({onLoad:t,onProgress:n,onError:r});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),c=this.mimeType,h=this.responseType;fetch(o).then(d=>{if(d.status===200||d.status===0){if(d.status===0&&ft("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||d.body===void 0||d.body.getReader===void 0)return d;const f=Hi[e],m=d.body.getReader(),_=d.headers.get("X-File-Size")||d.headers.get("Content-Length"),v=_?parseInt(_):0,x=v!==0;let w=0;const g=new ReadableStream({start(b){I();function I(){m.read().then(({done:F,value:D})=>{if(F)b.close();else{w+=D.byteLength;const U=new ProgressEvent("progress",{lengthComputable:x,loaded:w,total:v});for(let A=0,M=f.length;A<M;A++){const C=f[A];C.onProgress&&C.onProgress(U)}b.enqueue(D),I()}},F=>{b.error(F)})}}});return new Response(g)}else throw new Pb(`fetch for "${d.url}" responded with ${d.status}: ${d.statusText}`,d)}).then(d=>{switch(h){case"arraybuffer":return d.arrayBuffer();case"blob":return d.blob();case"document":return d.text().then(f=>new DOMParser().parseFromString(f,c));case"json":return d.json();default:if(c==="")return d.text();{const m=/charset="?([^;"\s]*)"?/i.exec(c),_=m&&m[1]?m[1].toLowerCase():void 0,v=new TextDecoder(_);return d.arrayBuffer().then(x=>v.decode(x))}}}).then(d=>{Xi.add(`file:${e}`,d);const f=Hi[e];delete Hi[e];for(let m=0,_=f.length;m<_;m++){const v=f[m];v.onLoad&&v.onLoad(d)}}).catch(d=>{const f=Hi[e];if(f===void 0)throw this.manager.itemError(e),d;delete Hi[e];for(let m=0,_=f.length;m<_;m++){const v=f[m];v.onError&&v.onError(d)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Jr=new WeakMap;class Lb extends Ss{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Xi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let m=Jr.get(o);m===void 0&&(m=[],Jr.set(o,m)),m.push({onLoad:t,onError:r})}return o}const c=oa("img");function h(){f(),t&&t(this);const m=Jr.get(this)||[];for(let _=0;_<m.length;_++){const v=m[_];v.onLoad&&v.onLoad(this)}Jr.delete(this),s.manager.itemEnd(e)}function d(m){f(),r&&r(m),Xi.remove(`image:${e}`);const _=Jr.get(this)||[];for(let v=0;v<_.length;v++){const x=_[v];x.onError&&x.onError(m)}Jr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){c.removeEventListener("load",h,!1),c.removeEventListener("error",d,!1)}return c.addEventListener("load",h,!1),c.addEventListener("error",d,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),Xi.add(`image:${e}`,c),s.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}}class Ib extends Ss{constructor(e){super(e)}load(e,t,n,r){const s=new vn,o=new Lb(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(c){s.image=c,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class Fo extends Qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Db extends Fo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Al=new Et,od=new K,ld=new K;class cu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new la,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;od.setFromMatrixPosition(e.matrixWorld),t.position.copy(od),ld.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ld),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Al.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Al,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,c=r?r.w/s.y:1,h=r?r.x/s.x:0,d=r?r.y/s.y:0;e.coordinateSystem===aa||e.reversedDepth?t.set(.5*o,0,0,.5*o+h,0,.5*c,0,.5*c+d,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+h,0,.5*c,0,.5*c+d,0,0,.5,.5,0,0,0,1),t.multiply(Al)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ja=new K,Qa=new zt,yi=new K;class jf extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ja,Qa,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Qa,yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ja,Qa,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Qa,yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const tr=new K,cd=new bt,ud=new bt;class Dn extends jf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fs*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(tr.x,tr.y).multiplyScalar(-e/tr.z),tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(tr.x,tr.y).multiplyScalar(-e/tr.z)}getViewSize(e,t){return this.getViewBounds(e,cd,ud),t.subVectors(ud,cd)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Js*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const h=o.fullWidth,d=o.fullHeight;s+=o.offsetX*r/h,t-=o.offsetY*n/d,r*=o.width/h,n*=o.height/d}const c=this.filmOffset;c!==0&&(s+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Nb extends cu{constructor(){super(new Dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=fs*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Fb extends Fo{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Nb}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Ub extends cu{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0}}class Ob extends Fo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Ub}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class fa extends jf{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,c=r+t,h=r-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,o=s+d*this.view.width,c-=f*this.view.offsetY,h=c-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,c,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class kb extends cu{constructor(){super(new fa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cc extends Fo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new kb}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class ea{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Rl=new WeakMap;class Bb extends Ss{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ft("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ft("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Xi.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(d=>{Rl.has(o)===!0?(r&&r(Rl.get(o)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(d),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);return}const c={};c.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",c.headers=this.requestHeader,c.priority=this.priority,c.cache=this.cache,c.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const h=fetch(e,c).then(function(d){return d.blob()}).then(function(d){return createImageBitmap(d,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(d){return Xi.add(`image-bitmap:${e}`,d),t&&t(d),s.manager.itemEnd(e),d}).catch(function(d){r&&r(d),Rl.set(h,d),Xi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Xi.add(`image-bitmap:${e}`,h),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Qr=-90,es=1;class Pc extends Qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Dn(Qr,es,e,t);r.layers=this.layers,this.add(r);const s=new Dn(Qr,es,e,t);s.layers=this.layers,this.add(s);const o=new Dn(Qr,es,e,t);o.layers=this.layers,this.add(o);const c=new Dn(Qr,es,e,t);c.layers=this.layers,this.add(c);const h=new Dn(Qr,es,e,t);h.layers=this.layers,this.add(h);const d=new Dn(Qr,es,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,c,h]=t;for(const d of t)this.remove(d);if(e===ui)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,c,h,d,f]=this.children,m=e.getRenderTarget(),_=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),n.texture.mipmapsAutoUpdate=w,e.setRenderTarget(n,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(m,_,v),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class zb extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const uu="\\[\\]\\.:\\/",Hb=new RegExp("["+uu+"]","g"),hu="[^"+uu+"]",Gb="[^"+uu.replace("\\.","")+"]",Vb=/((?:WC+[\/:])*)/.source.replace("WC",hu),Wb=/(WCOD+)?/.source.replace("WCOD",Gb),Xb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hu),jb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hu),qb=new RegExp("^"+Vb+Wb+Xb+jb+"$"),Yb=["material","materials","bones","map"];class Kb{constructor(e,t,n){const r=n||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Xt{constructor(e,t,n){this.path=t,this.parsedPath=n||Xt.parseTrackName(t),this.node=Xt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Xt.Composite(e,t,n):new Xt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hb,"")}static parseTrackName(e){const t=qb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=n.nodeName.substring(r+1);Yb.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let o=0;o<s.length;o++){const c=s[o];if(c.name===t||c.uuid===t)return c;const h=n(c.children);if(h)return h}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,r=t.propertyName;let s=t.propertyIndex;if(e||(e=Xt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let d=t.objectIndex;switch(n){case"materials":if(!e.material){Mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Mt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Mt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===d){d=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Mt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Mt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(d!==void 0){if(e[d]===void 0){Mt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}const o=e[r];if(o===void 0){const d=t.nodeName;Mt("PropertyBinding: Trying to update property for track: "+d+"."+r+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Xt.Composite=Kb;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class hd{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Lt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Lt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class $b extends pr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function dd(i,e,t,n){const r=Zb(n);switch(t){case Sf:return i*e;case qc:return i*e/r.components*r.byteLength;case Yc:return i*e/r.components*r.byteLength;case Ur:return i*e*2/r.components*r.byteLength;case Kc:return i*e*2/r.components*r.byteLength;case Mf:return i*e*3/r.components*r.byteLength;case ci:return i*e*4/r.components*r.byteLength;case $c:return i*e*4/r.components*r.byteLength;case co:case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ho:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:case Ql:return Math.max(i,16)*Math.max(e,8)/4;case $l:case Jl:return Math.max(i,8)*Math.max(e,8)/2;case ec:case tc:case ic:case rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nc:case bo:case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case hc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case bc:case xc:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Mc:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*8;case xo:case wc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zb(i){switch(i){case qn:case vf:return{byteLength:1,components:1};case ia:case yf:case Ci:return{byteLength:2,components:1};case Xc:case jc:return{byteLength:2,components:4};case Ri:case Wc:case ti:return{byteLength:4,components:1};case bf:case xf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gc}}));typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gc);function qf(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Jb(i){const e=new WeakMap;function t(c,h){const d=c.array,f=c.usage,m=d.byteLength,_=i.createBuffer();i.bindBuffer(h,_),i.bufferData(h,d,f),c.onUploadCallback();let v;if(d instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)v=i.HALF_FLOAT;else if(d instanceof Uint16Array)c.isFloat16BufferAttribute?v=i.HALF_FLOAT:v=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)v=i.SHORT;else if(d instanceof Uint32Array)v=i.UNSIGNED_INT;else if(d instanceof Int32Array)v=i.INT;else if(d instanceof Int8Array)v=i.BYTE;else if(d instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:m}}function n(c,h,d){const f=h.array,m=h.updateRanges;if(i.bindBuffer(d,c),m.length===0)i.bufferSubData(d,0,f);else{m.sort((v,x)=>v.start-x.start);let _=0;for(let v=1;v<m.length;v++){const x=m[_],w=m[v];w.start<=x.start+x.count+1?x.count=Math.max(x.count,w.start+w.count-x.start):(++_,m[_]=w)}m.length=_+1;for(let v=0,x=m.length;v<x;v++){const w=m[v];i.bufferSubData(d,w.start*f.BYTES_PER_ELEMENT,f,w.start,w.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function s(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=e.get(c);h&&(i.deleteBuffer(h.buffer),e.delete(c))}function o(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const d=e.get(c);if(d===void 0)e.set(c,t(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,c,h),d.version=c.version}}return{get:r,remove:s,update:o}}var Qb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ex=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,tx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ix=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ax=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ox=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,lx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ux=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,dx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,fx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Sx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Mx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Ex=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ax=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Px=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Lx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ix=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Dx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Fx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ux=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ox=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,zx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Wx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Xx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,$x=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Zx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Jx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eS=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,tS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,aS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,oS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,lS=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dS=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pS=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,mS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_S=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,gS=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,vS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xS=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,SS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,MS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ES=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,TS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,AS=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,RS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,CS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,PS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,LS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,IS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,DS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,NS=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,FS=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,US=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,OS=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,kS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,BS=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,zS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,HS=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,GS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,VS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,WS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,XS=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,jS=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,qS=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,YS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,KS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$S=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ZS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const JS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,QS=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tM=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,sM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,aM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,oM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,lM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,hM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,fM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_M=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,gM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,yM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,SM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,MM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,EM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,TM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,AM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,RM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,CM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,PM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,LM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ct={alphahash_fragment:Qb,alphahash_pars_fragment:ex,alphamap_fragment:tx,alphamap_pars_fragment:nx,alphatest_fragment:ix,alphatest_pars_fragment:rx,aomap_fragment:sx,aomap_pars_fragment:ax,batching_pars_vertex:ox,batching_vertex:lx,begin_vertex:cx,beginnormal_vertex:ux,bsdfs:hx,iridescence_fragment:dx,bumpmap_pars_fragment:fx,clipping_planes_fragment:px,clipping_planes_pars_fragment:mx,clipping_planes_pars_vertex:_x,clipping_planes_vertex:gx,color_fragment:vx,color_pars_fragment:yx,color_pars_vertex:bx,color_vertex:xx,common:Sx,defaultnormal_vertex:Mx,displacementmap_pars_vertex:Ex,displacementmap_vertex:wx,emissivemap_fragment:Tx,emissivemap_pars_fragment:Ax,colorspace_fragment:Rx,colorspace_pars_fragment:Cx,envmap_fragment:Px,envmap_common_pars_fragment:Lx,envmap_pars_fragment:Ix,envmap_pars_vertex:Dx,envmap_physical_pars_fragment:Wx,envmap_vertex:Nx,fog_vertex:Fx,fog_pars_vertex:Ux,fog_fragment:Ox,fog_pars_fragment:kx,gradientmap_pars_fragment:Bx,lightmap_pars_fragment:zx,lights_lambert_fragment:Hx,lights_lambert_pars_fragment:Gx,lights_pars_begin:Vx,lights_toon_fragment:Xx,lights_toon_pars_fragment:jx,lights_phong_fragment:qx,lights_phong_pars_fragment:Yx,lights_physical_fragment:Kx,lights_physical_pars_fragment:$x,lights_fragment_begin:Zx,lights_fragment_maps:Jx,lights_fragment_end:Qx,lightprobes_pars_fragment:eS,logdepthbuf_fragment:tS,logdepthbuf_pars_fragment:nS,logdepthbuf_pars_vertex:iS,logdepthbuf_vertex:rS,map_fragment:sS,map_pars_fragment:aS,map_particle_fragment:oS,map_particle_pars_fragment:lS,metalnessmap_fragment:cS,metalnessmap_pars_fragment:uS,morphinstance_vertex:hS,morphcolor_vertex:dS,morphnormal_vertex:fS,morphtarget_pars_vertex:pS,morphtarget_vertex:mS,normal_fragment_begin:_S,normal_fragment_maps:gS,normal_pars_fragment:vS,normal_pars_vertex:yS,normal_vertex:bS,normalmap_pars_fragment:xS,clearcoat_normal_fragment_begin:SS,clearcoat_normal_fragment_maps:MS,clearcoat_pars_fragment:ES,iridescence_pars_fragment:wS,opaque_fragment:TS,packing:AS,premultiplied_alpha_fragment:RS,project_vertex:CS,dithering_fragment:PS,dithering_pars_fragment:LS,roughnessmap_fragment:IS,roughnessmap_pars_fragment:DS,shadowmap_pars_fragment:NS,shadowmap_pars_vertex:FS,shadowmap_vertex:US,shadowmask_pars_fragment:OS,skinbase_vertex:kS,skinning_pars_vertex:BS,skinning_vertex:zS,skinnormal_vertex:HS,specularmap_fragment:GS,specularmap_pars_fragment:VS,tonemapping_fragment:WS,tonemapping_pars_fragment:XS,transmission_fragment:jS,transmission_pars_fragment:qS,uv_pars_fragment:YS,uv_pars_vertex:KS,uv_vertex:$S,worldpos_vertex:ZS,background_vert:JS,background_frag:QS,backgroundCube_vert:eM,backgroundCube_frag:tM,cube_vert:nM,cube_frag:iM,depth_vert:rM,depth_frag:sM,distance_vert:aM,distance_frag:oM,equirect_vert:lM,equirect_frag:cM,linedashed_vert:uM,linedashed_frag:hM,meshbasic_vert:dM,meshbasic_frag:fM,meshlambert_vert:pM,meshlambert_frag:mM,meshmatcap_vert:_M,meshmatcap_frag:gM,meshnormal_vert:vM,meshnormal_frag:yM,meshphong_vert:bM,meshphong_frag:xM,meshphysical_vert:SM,meshphysical_frag:MM,meshtoon_vert:EM,meshtoon_frag:wM,points_vert:TM,points_frag:AM,shadow_vert:RM,shadow_frag:CM,sprite_vert:PM,sprite_frag:LM},Ze={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},Si={basic:{uniforms:In([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:In([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:In([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:In([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:In([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new vt(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:In([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:In([Ze.points,Ze.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:In([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:In([Ze.common,Ze.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:In([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:In([Ze.sprite,Ze.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distance:{uniforms:In([Ze.common,Ze.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distance_vert,fragmentShader:Ct.distance_frag},shadow:{uniforms:In([Ze.lights,Ze.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};Si.physical={uniforms:In([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};const eo={r:0,b:0,g:0},IM=new Et,Yf=new wt;Yf.set(-1,0,0,0,1,0,0,0,1);function DM(i,e,t,n,r,s){const o=new vt(0);let c=r===!0?0:1,h,d,f=null,m=0,_=null;function v(I){let F=I.isScene===!0?I.background:null;if(F&&F.isTexture){const D=I.backgroundBlurriness>0;F=e.get(F,D)}return F}function x(I){let F=!1;const D=v(I);D===null?g(o,c):D&&D.isColor&&(g(D,1),F=!0);const U=i.xr.getEnvironmentBlendMode();U==="additive"?t.buffers.color.setClear(0,0,0,1,s):U==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||F)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(I,F){const D=v(F);D&&D.isCubeTexture?(d===void 0&&(d=new Zn(new gs(1,1,1),new Or({name:"BackgroundCubeMaterial",uniforms:ms(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(U,A,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),d.material.uniforms.envMap.value=D,d.material.uniforms.backgroundBlurriness.value=F.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(IM.makeRotationFromEuler(F.backgroundRotation)).transpose(),D.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(Yf),d.material.toneMapped=Nt.getTransfer(D.colorSpace)!==Wt,(f!==D||m!==D.version||_!==i.toneMapping)&&(d.material.needsUpdate=!0,f=D,m=D.version,_=i.toneMapping),d.layers.enableAll(),I.unshift(d,d.geometry,d.material,0,0,null)):D&&D.isTexture&&(h===void 0&&(h=new Zn(new vs(2,2),new Or({name:"BackgroundMaterial",uniforms:ms(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=D,h.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,h.material.toneMapped=Nt.getTransfer(D.colorSpace)!==Wt,D.matrixAutoUpdate===!0&&D.updateMatrix(),h.material.uniforms.uvTransform.value.copy(D.matrix),(f!==D||m!==D.version||_!==i.toneMapping)&&(h.material.needsUpdate=!0,f=D,m=D.version,_=i.toneMapping),h.layers.enableAll(),I.unshift(h,h.geometry,h.material,0,0,null))}function g(I,F){I.getRGB(eo,Gf(i)),t.buffers.color.setClear(eo.r,eo.g,eo.b,F,s)}function b(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(I,F=1){o.set(I),c=F,g(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(I){c=I,g(o,c)},render:x,addToRenderList:w,dispose:b}}function NM(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=_(null);let s=r,o=!1;function c(q,Y,ie,B,ne){let oe=!1;const re=m(q,B,ie,Y);s!==re&&(s=re,d(s.object)),oe=v(q,B,ie,ne),oe&&x(q,B,ie,ne),ne!==null&&e.update(ne,i.ELEMENT_ARRAY_BUFFER),(oe||o)&&(o=!1,D(q,Y,ie,B),ne!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ne).buffer))}function h(){return i.createVertexArray()}function d(q){return i.bindVertexArray(q)}function f(q){return i.deleteVertexArray(q)}function m(q,Y,ie,B){const ne=B.wireframe===!0;let oe=n[Y.id];oe===void 0&&(oe={},n[Y.id]=oe);const re=q.isInstancedMesh===!0?q.id:0;let Se=oe[re];Se===void 0&&(Se={},oe[re]=Se);let ce=Se[ie.id];ce===void 0&&(ce={},Se[ie.id]=ce);let de=ce[ne];return de===void 0&&(de=_(h()),ce[ne]=de),de}function _(q){const Y=[],ie=[],B=[];for(let ne=0;ne<t;ne++)Y[ne]=0,ie[ne]=0,B[ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:ie,attributeDivisors:B,object:q,attributes:{},index:null}}function v(q,Y,ie,B){const ne=s.attributes,oe=Y.attributes;let re=0;const Se=ie.getAttributes();for(const ce in Se)if(Se[ce].location>=0){const ve=ne[ce];let Ye=oe[ce];if(Ye===void 0&&(ce==="instanceMatrix"&&q.instanceMatrix&&(Ye=q.instanceMatrix),ce==="instanceColor"&&q.instanceColor&&(Ye=q.instanceColor)),ve===void 0||ve.attribute!==Ye||Ye&&ve.data!==Ye.data)return!0;re++}return s.attributesNum!==re||s.index!==B}function x(q,Y,ie,B){const ne={},oe=Y.attributes;let re=0;const Se=ie.getAttributes();for(const ce in Se)if(Se[ce].location>=0){let ve=oe[ce];ve===void 0&&(ce==="instanceMatrix"&&q.instanceMatrix&&(ve=q.instanceMatrix),ce==="instanceColor"&&q.instanceColor&&(ve=q.instanceColor));const Ye={};Ye.attribute=ve,ve&&ve.data&&(Ye.data=ve.data),ne[ce]=Ye,re++}s.attributes=ne,s.attributesNum=re,s.index=B}function w(){const q=s.newAttributes;for(let Y=0,ie=q.length;Y<ie;Y++)q[Y]=0}function g(q){b(q,0)}function b(q,Y){const ie=s.newAttributes,B=s.enabledAttributes,ne=s.attributeDivisors;ie[q]=1,B[q]===0&&(i.enableVertexAttribArray(q),B[q]=1),ne[q]!==Y&&(i.vertexAttribDivisor(q,Y),ne[q]=Y)}function I(){const q=s.newAttributes,Y=s.enabledAttributes;for(let ie=0,B=Y.length;ie<B;ie++)Y[ie]!==q[ie]&&(i.disableVertexAttribArray(ie),Y[ie]=0)}function F(q,Y,ie,B,ne,oe,re){re===!0?i.vertexAttribIPointer(q,Y,ie,ne,oe):i.vertexAttribPointer(q,Y,ie,B,ne,oe)}function D(q,Y,ie,B){w();const ne=B.attributes,oe=ie.getAttributes(),re=Y.defaultAttributeValues;for(const Se in oe){const ce=oe[Se];if(ce.location>=0){let de=ne[Se];if(de===void 0&&(Se==="instanceMatrix"&&q.instanceMatrix&&(de=q.instanceMatrix),Se==="instanceColor"&&q.instanceColor&&(de=q.instanceColor)),de!==void 0){const ve=de.normalized,Ye=de.itemSize,rt=e.get(de);if(rt===void 0)continue;const ee=rt.buffer,xe=rt.type,ze=rt.bytesPerElement,et=xe===i.INT||xe===i.UNSIGNED_INT||de.gpuType===Wc;if(de.isInterleavedBufferAttribute){const le=de.data,Le=le.isInterleavedBuffer===!0?le.stride:le.itemSize,Ft=de.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let lt=0;lt<ce.locationSize;lt++)b(ce.location+lt,le.meshPerAttribute);q.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let lt=0;lt<ce.locationSize;lt++)g(ce.location+lt);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let lt=0;lt<ce.locationSize;lt++)F(ce.location+lt,Ye/ce.locationSize,xe,ve,Le*ze,(Ft+Ye/ce.locationSize*lt)*ze,et)}else{if(de.isInstancedBufferAttribute){for(let le=0;le<ce.locationSize;le++)b(ce.location+le,de.meshPerAttribute);q.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let le=0;le<ce.locationSize;le++)g(ce.location+le);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let le=0;le<ce.locationSize;le++)F(ce.location+le,Ye/ce.locationSize,xe,ve,Ye*ze,Ye/ce.locationSize*le*ze,et)}}else if(re!==void 0){const ve=re[Se];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(ce.location,ve);break;case 3:i.vertexAttrib3fv(ce.location,ve);break;case 4:i.vertexAttrib4fv(ce.location,ve);break;default:i.vertexAttrib1fv(ce.location,ve)}}}}I()}function U(){H();for(const q in n){const Y=n[q];for(const ie in Y){const B=Y[ie];for(const ne in B){const oe=B[ne];for(const re in oe)f(oe[re].object),delete oe[re];delete B[ne]}}delete n[q]}}function A(q){if(n[q.id]===void 0)return;const Y=n[q.id];for(const ie in Y){const B=Y[ie];for(const ne in B){const oe=B[ne];for(const re in oe)f(oe[re].object),delete oe[re];delete B[ne]}}delete n[q.id]}function M(q){for(const Y in n){const ie=n[Y];for(const B in ie){const ne=ie[B];if(ne[q.id]===void 0)continue;const oe=ne[q.id];for(const re in oe)f(oe[re].object),delete oe[re];delete ne[q.id]}}}function C(q){for(const Y in n){const ie=n[Y],B=q.isInstancedMesh===!0?q.id:0,ne=ie[B];if(ne!==void 0){for(const oe in ne){const re=ne[oe];for(const Se in re)f(re[Se].object),delete re[Se];delete ne[oe]}delete ie[B],Object.keys(ie).length===0&&delete n[Y]}}}function H(){N(),o=!0,s!==r&&(s=r,d(s.object))}function N(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:H,resetDefaultState:N,dispose:U,releaseStatesOfGeometry:A,releaseStatesOfObject:C,releaseStatesOfProgram:M,initAttributes:w,enableAttribute:g,disableUnusedAttributes:I}}function FM(i,e,t){let n;function r(h){n=h}function s(h,d){i.drawArrays(n,h,d),t.update(d,n,1)}function o(h,d,f){f!==0&&(i.drawArraysInstanced(n,h,d,f),t.update(d,n,f))}function c(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,d,0,f);let _=0;for(let v=0;v<f;v++)_+=d[v];t.update(_,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=c}function UM(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(M){return!(M!==ci&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(M){const C=M===Ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==qn&&M!==ti&&!C&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const f=h(d);f!==d&&(ft("WebGLRenderer:",d,"not supported, using",f,"instead."),d=f);const m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),_=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),b=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),F=i.getParameter(i.MAX_VARYING_VECTORS),D=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:c,precision:d,logarithmicDepthBuffer:_,reversedDepthBuffer:m,maxTextures:v,maxVertexTextures:x,maxTextureSize:w,maxCubemapSize:g,maxAttributes:b,maxVertexUniforms:I,maxVaryings:F,maxFragmentUniforms:D,maxSamples:U,samples:A}}function OM(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new Vi,c=new wt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(m,_){const v=m.length!==0||_||n!==0||r;return r=_,n=m.length,v},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,_){t=f(m,_,0)},this.setState=function(m,_,v){const x=m.clippingPlanes,w=m.clipIntersection,g=m.clipShadows,b=i.get(m);if(!r||x===null||x.length===0||s&&!g)s?f(null):d();else{const I=s?0:n,F=I*4;let D=b.clippingState||null;h.value=D,D=f(x,_,F,v);for(let U=0;U!==F;++U)D[U]=t[U];b.clippingState=D,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=I}};function d(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(m,_,v,x){const w=m!==null?m.length:0;let g=null;if(w!==0){if(g=h.value,x!==!0||g===null){const b=v+w*4,I=_.matrixWorldInverse;c.getNormalMatrix(I),(g===null||g.length<b)&&(g=new Float32Array(b));for(let F=0,D=v;F!==w;++F,D+=4)o.copy(m[F]).applyMatrix4(I,c),o.normal.toArray(g,D),g[D+3]=o.constant}h.value=g,h.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,g}}class du extends di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Bf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new gs(5,5,5),s=new Or({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wn,blending:ss});s.uniforms.tEquirect.value=t;const o=new Zn(r,s),c=t.minFilter;return t.minFilter===wi&&(t.minFilter=Mn),new Pc(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}const fd=256,kM=3,BM=20,Kf=256,$f=16,zM=3,HM=new K,GM=new vt;class Co{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Pc(1,10,null),this._boxMesh=new Zn(new gs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:c=HM}=s,h=this._renderer;this._setSize(o);const d=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const m=h.autoClear,_=h.autoClearColor,v=h.autoClearDepth,x=h.autoClearStencil,w=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,w===null&&(e.background=h.getClearColor(GM));const g=new Pc(n,r,f);return g.position.copy(c),g.update(h,e),h.autoClear=m,h.autoClearColor=_,h.autoClearDepth=v,h.autoClearStencil=x,e.background=w,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(d,t)),this._applyPMREM(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fd,Pf(e))}_fromTexture(e,t){e.mapping===us||e.mapping===na?this._setSize(e.image.length===0?fd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=pd(e,!1,!1),n=Math.log2(e)-kM;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===us||e.mapping===na?(this._cubemapMaterial===null&&(this._cubemapMaterial=_d()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=md()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=VM(),this._integrationMaterial=WM());const t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/$f);for(let o=0;o<=n;o++){const c=Co.lodToRoughness(o,n);if(o>n-zM)s.roughness.value=c,this._renderCube(e,o,this._integrationMaterial);else{const h=c>0?Math.log2(t)+.5*Math.log2(6/(Kf*Math.pow(c,4)))+.5:0;r.roughness.value=c,r.lodBias.value=h,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=XM());const n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}}function pd(i,e,t){return new du(i,{minFilter:wi,generateMipmaps:e,type:Ci,colorSpace:$n,depthBuffer:t})}function pa(i,e,t){return new Or({name:i,uniforms:e,vertexShader:Ct.cube_vert,fragmentShader:t,side:Wn,blending:ss,depthTest:!1,depthWrite:!1})}function VM(){return pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function WM(){return pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$f}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function XM(){return pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${BM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function md(){return pa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function _d(){return pa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function jM(i){let e=new WeakMap,t=new WeakMap,n=null;function r(_,v=!1){return _==null?null:v?o(_):s(_)}function s(_){if(_&&_.isTexture){const v=_.mapping;if(v===el||v===tl)if(e.has(_)){const x=e.get(_).texture;return c(x,_.mapping)}else{const x=_.image;if(x&&x.height>0){const w=new du(x.height);return w.fromEquirectangularTexture(i,_),e.set(_,w),_.addEventListener("dispose",d),c(w.texture,_.mapping)}else return null}}return _}function o(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const v=_.mapping,x=v===el||v===tl,w=v===us||v===na;if(x||w){let g=t.get(_);const b=g!==void 0?g.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==b)return n===null&&(n=new Co(i)),g=x?n.fromEquirectangular(_,g):n.fromCubemap(_,g),g.texture.pmremVersion=_.pmremVersion,t.set(_,g),g.texture;if(g!==void 0)return g.texture;{const I=_.image;return x&&I&&I.height>0||w&&I&&h(I)?(n===null&&(n=new Co(i)),g=x?n.fromEquirectangular(_):n.fromCubemap(_),g.texture.pmremVersion=_.pmremVersion,t.set(_,g),_.addEventListener("dispose",f),g.texture):null}}}return _}function c(_,v){return v===el?_.mapping=us:v===tl&&(_.mapping=na),_}function h(_){let v=0;const x=6;for(let w=0;w<x;w++)_[w]!==void 0&&v++;return v===x}function d(_){const v=_.target;v.removeEventListener("dispose",d);const x=e.get(v);x!==void 0&&(e.delete(v),x.dispose())}function f(_){const v=_.target;v.removeEventListener("dispose",f);const x=t.get(v);x!==void 0&&(t.delete(v),x.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:m}}function qM(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&as("WebGLRenderer: "+n+" extension not supported."),r}}}function YM(i,e,t,n){const r={},s=new WeakMap,o=new FinalizationRegistry(x=>delete r[x]);function c(x){h(x.target)}function h(x){x.index!==null&&e.remove(x.index);for(const g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",c),delete r[x.id],o.unregister(x);const w=s.get(x);w&&(e.remove(w),s.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function d(x,w){return r[w.id]!==void 0||(w.addEventListener("dispose",c),r[w.id]=new WeakRef(w),o.register(w,w.id,w),t.memory.geometries++),w}function f(x){const w=x.attributes;for(const g in w)e.update(w[g],i.ARRAY_BUFFER)}function m(x){const w=x.index,g=x.attributes.position;let b=0;if(g===void 0)return;const I=w!==null?w.array.length:g.array.length/3-1,F=g.count>=65535?Ff:Nf,D=new F(Math.ceil(I/3)*6,1),U=D.array;if(w!==null){const M=w.array;b=w.version;for(let C=0,H=0;C<I;C+=3){const N=M[C+0],q=M[C+1],Y=M[C+2];U[H++]=N,U[H++]=q,U[H++]=q,U[H++]=Y,U[H++]=Y,U[H++]=N}}else{b=g.version;for(let M=0,C=0;M<I;M+=3){const H=M+0,N=M+1,q=M+2;U[C++]=H,U[C++]=N,U[C++]=N,U[C++]=q,U[C++]=q,U[C++]=H}}D.version=b;const A=s.get(x);A&&e.remove(A),s.set(x,D)}function _(x){const w=s.get(x);if(w){const g=x.index;g!==null&&w.version<g.version&&m(x)}else m(x);return s.get(x)}function v(){for(const x in r){const w=r[x].deref();w!==void 0&&h(w)}}return{get:d,update:f,getWireframeAttribute:_,dispose:v}}function KM(i,e,t){let n;function r(m){n=m}let s,o;function c(m){s=m.type,o=m.bytesPerElement}function h(m,_){i.drawElements(n,_,s,m*o),t.update(_,n,1)}function d(m,_,v){v!==0&&(i.drawElementsInstanced(n,_,s,m*o,v),t.update(_,n,v))}function f(m,_,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,_,0,s,m,0,v);let w=0;for(let g=0;g<v;g++)w+=_[g];t.update(w,n,1)}this.setMode=r,this.setIndex=c,this.render=h,this.renderInstances=d,this.renderMultiDraw=f}function $M(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,c){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=c*(s/3);break;case i.LINES:t.lines+=c*(s/2);break;case i.LINE_STRIP:t.lines+=c*(s-1);break;case i.LINE_LOOP:t.lines+=c*s;break;case i.POINTS:t.points+=c*s;break;default:Mt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function ZM(i,e,t){const n=new WeakMap,r=new Kt;function s(o,c,h){const d=o.morphTargetInfluences,f=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,m=f!==void 0?f.length:0;let _=n.get(c);if(_===void 0||_.count!==m){let H=function(){M.dispose(),n.delete(c),c.removeEventListener("dispose",H)};_!==void 0&&_.texture.dispose();const v=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,w=c.morphAttributes.color!==void 0,g=c.morphAttributes.position||[],b=c.morphAttributes.normal||[],I=c.morphAttributes.color||[];let F=0;v===!0&&(F=1),x===!0&&(F=2),w===!0&&(F=3);let D=c.attributes.position.count*F,U=1;D>e.maxTextureSize&&(U=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const A=new Float32Array(D*U*4*m),M=new Lf(A,D,U,m);M.type=ti,M.needsUpdate=!0;const C=F*4;for(let N=0;N<m;N++){const q=g[N],Y=b[N],ie=I[N],B=D*U*4*N;for(let ne=0;ne<q.count;ne++){const oe=ne*C;v===!0&&(r.fromBufferAttribute(q,ne),A[B+oe+0]=r.x,A[B+oe+1]=r.y,A[B+oe+2]=r.z,A[B+oe+3]=0),x===!0&&(r.fromBufferAttribute(Y,ne),A[B+oe+4]=r.x,A[B+oe+5]=r.y,A[B+oe+6]=r.z,A[B+oe+7]=0),w===!0&&(r.fromBufferAttribute(ie,ne),A[B+oe+8]=r.x,A[B+oe+9]=r.y,A[B+oe+10]=r.z,A[B+oe+11]=ie.itemSize===4?r.w:1)}}_={count:m,texture:M,size:new bt(D,U)},n.set(c,_),c.addEventListener("dispose",H)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let v=0;for(let w=0;w<d.length;w++)v+=d[w];const x=c.morphTargetsRelative?1:1-v;h.getUniforms().setValue(i,"morphTargetBaseInfluence",x),h.getUniforms().setValue(i,"morphTargetInfluences",d)}h.getUniforms().setValue(i,"morphTargetsTexture",_.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}return{update:s}}function JM(i,e,t,n,r){let s=new WeakMap;function o(d){const f=r.render.frame,m=d.geometry,_=e.get(d,m);if(s.get(_)!==f&&(e.update(_),s.set(_,f)),d.isInstancedMesh&&(d.hasEventListener("dispose",h)===!1&&d.addEventListener("dispose",h),s.get(d)!==f&&(t.update(d.instanceMatrix,i.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,i.ARRAY_BUFFER),s.set(d,f))),d.isSkinnedMesh){const v=d.skeleton;s.get(v)!==f&&(v.update(),s.set(v,f))}return _}function c(){s=new WeakMap}function h(d){const f=d.target;f.removeEventListener("dispose",h),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:c}}const QM={[uf]:"LINEAR_TONE_MAPPING",[hf]:"REINHARD_TONE_MAPPING",[df]:"CINEON_TONE_MAPPING",[Vc]:"ACES_FILMIC_TONE_MAPPING",[pf]:"AGX_TONE_MAPPING",[mf]:"NEUTRAL_TONE_MAPPING",[ff]:"CUSTOM_TONE_MAPPING"};function eE(i,e,t,n,r,s){const o=new di(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let c=null,h=null,d=null;const f=new kn;f.setAttribute("position",new rn([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new rn([0,2,0,0,2,0],2));const m=new fb({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),_=new Zn(f,m),v=new fa(-1,1,1,-1,0,1);let x=null,w=null,g=!1,b,I=null,F=[],D=!1;this.setSize=function(U,A){o.setSize(U,A),c!==null&&c.setSize(U,A),h!==null&&h.setSize(U,A);for(let M=0;M<F.length;M++){const C=F[M];C.setSize&&C.setSize(U,A)}},this.setEffects=function(U){F=U,D=F.length>0&&F[0].isRenderPass===!0;const A=o.width,M=o.height;F.length>0&&c===null&&(c=new di(A,M,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),h=new di(A,M,{type:Ci,depthBuffer:!1,stencilBuffer:!1}));const C=r===!0&&F.some(H=>H.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&d===null&&(d=new ps(A,M),s===!0&&(d.format=lr,d.type=ds)),o.dispose(),o.depthTexture=C?d:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let H=0;H<F.length;H++){const N=F[H];N.setSize&&N.setSize(A,M),C&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(d)}},this.begin=function(U,A){if(g||U.toneMapping===ji&&F.length===0)return!1;if(I=A,A!==null){const M=A.width,C=A.height;(o.width!==M||o.height!==C)&&this.setSize(M,C)}return D===!1&&U.setRenderTarget(o),b=U.toneMapping,U.toneMapping=ji,!0},this.hasRenderPass=function(){return D},this.end=function(U,A){U.toneMapping=b,g=!0;let M=o,C=c;for(let H=0;H<F.length;H++){const N=F[H];N.enabled!==!1&&(N.render(U,C,M,A),N.needsSwap!==!1&&(M=C,C=C===c?h:c))}if(x!==U.outputColorSpace||w!==U.toneMapping){x=U.outputColorSpace,w=U.toneMapping,m.defines={},Nt.getTransfer(x)===Wt&&(m.defines.SRGB_TRANSFER="");const H=QM[w];H&&(m.defines[H]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=M.texture,U.setRenderTarget(I),U.render(_,v),I=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),f.dispose(),m.dispose()}}const Zf=new vn,Jf=new ps(1,1),Qf=new zf(1),e0=new Lf,t0=new Oy,n0=new Bf,gd=[],vd=[],yd=new Float32Array(16),bd=new Float32Array(9),xd=new Float32Array(4);function Ms(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=gd[r];if(s===void 0&&(s=new Float32Array(r),gd[r]=s),e!==0){n.toArray(s,0);for(let o=1,c=0;o!==e;++o)c+=t,i[o].toArray(s,c)}return s}function fn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function pn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Uo(i,e){let t=vd[e];t===void 0&&(t=new Int32Array(e),vd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function tE(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function nE(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2fv(this.addr,e),pn(t,e)}}function iE(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;i.uniform3fv(this.addr,e),pn(t,e)}}function rE(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4fv(this.addr,e),pn(t,e)}}function sE(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;xd.set(n),i.uniformMatrix2fv(this.addr,!1,xd),pn(t,n)}}function aE(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;bd.set(n),i.uniformMatrix3fv(this.addr,!1,bd),pn(t,n)}}function oE(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;yd.set(n),i.uniformMatrix4fv(this.addr,!1,yd),pn(t,n)}}function lE(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function cE(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2iv(this.addr,e),pn(t,e)}}function uE(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3iv(this.addr,e),pn(t,e)}}function hE(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4iv(this.addr,e),pn(t,e)}}function dE(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function fE(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2uiv(this.addr,e),pn(t,e)}}function pE(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3uiv(this.addr,e),pn(t,e)}}function mE(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4uiv(this.addr,e),pn(t,e)}}function Oo(i){return i.version===0&&(i.compareFunction=Af,i.needsUpdate=!0),i}function _E(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Oo(Jf):s=Zf,t.setTexture2D(e||s,r)}function gE(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||t0,r)}function vE(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Oo(Qf):s=n0,t.setTextureCube(e||s,r)}function yE(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||e0,r)}function bE(i){switch(i){case 5126:return tE;case 35664:return nE;case 35665:return iE;case 35666:return rE;case 35674:return sE;case 35675:return aE;case 35676:return oE;case 5124:case 35670:return lE;case 35667:case 35671:return cE;case 35668:case 35672:return uE;case 35669:case 35673:return hE;case 5125:return dE;case 36294:return fE;case 36295:return pE;case 36296:return mE;case 35678:case 36198:case 36298:case 36306:case 35682:return _E;case 35679:case 36299:case 36307:return gE;case 35680:case 36300:case 36308:case 36293:return vE;case 36289:case 36303:case 36311:case 36292:return yE}}function xE(i,e){i.uniform1fv(this.addr,e)}function SE(i,e){const t=Ms(e,this.size,2);i.uniform2fv(this.addr,t)}function ME(i,e){const t=Ms(e,this.size,3);i.uniform3fv(this.addr,t)}function EE(i,e){const t=Ms(e,this.size,4);i.uniform4fv(this.addr,t)}function wE(i,e){const t=Ms(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function TE(i,e){const t=Ms(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function AE(i,e){const t=Ms(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function RE(i,e){i.uniform1iv(this.addr,e)}function CE(i,e){i.uniform2iv(this.addr,e)}function PE(i,e){i.uniform3iv(this.addr,e)}function LE(i,e){i.uniform4iv(this.addr,e)}function IE(i,e){i.uniform1uiv(this.addr,e)}function DE(i,e){i.uniform2uiv(this.addr,e)}function NE(i,e){i.uniform3uiv(this.addr,e)}function FE(i,e){i.uniform4uiv(this.addr,e)}function UE(i,e,t){const n=this.cache,r=e.length,s=Uo(t,r);fn(n,s)||(i.uniform1iv(this.addr,s),pn(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Oo(Jf):o=Zf;for(let c=0;c!==r;++c)t.setTexture2D(e[c]||o,s[c])}function OE(i,e,t){const n=this.cache,r=e.length,s=Uo(t,r);fn(n,s)||(i.uniform1iv(this.addr,s),pn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||t0,s[o])}function kE(i,e,t){const n=this.cache,r=e.length,s=Uo(t,r);fn(n,s)||(i.uniform1iv(this.addr,s),pn(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Oo(Qf):o=n0;for(let c=0;c!==r;++c)t.setTextureCube(e[c]||o,s[c])}function BE(i,e,t){const n=this.cache,r=e.length,s=Uo(t,r);fn(n,s)||(i.uniform1iv(this.addr,s),pn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||e0,s[o])}function zE(i){switch(i){case 5126:return xE;case 35664:return SE;case 35665:return ME;case 35666:return EE;case 35674:return wE;case 35675:return TE;case 35676:return AE;case 5124:case 35670:return RE;case 35667:case 35671:return CE;case 35668:case 35672:return PE;case 35669:case 35673:return LE;case 5125:return IE;case 36294:return DE;case 36295:return NE;case 36296:return FE;case 35678:case 36198:case 36298:case 36306:case 35682:return UE;case 35679:case 36299:case 36307:return OE;case 35680:case 36300:case 36308:case 36293:return kE;case 36289:case 36303:case 36311:case 36292:return BE}}class HE{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=bE(t.type)}}class GE{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zE(t.type)}}class VE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const c=r[s];c.setValue(e,t[c.id],n)}}}const Cl=/(\w+)(\])?(\[|\.)?/g;function Sd(i,e){i.seq.push(e),i.map[e.id]=e}function WE(i,e,t){const n=i.name,r=n.length;for(Cl.lastIndex=0;;){const s=Cl.exec(n),o=Cl.lastIndex;let c=s[1];const h=s[2]==="]",d=s[3];if(h&&(c=c|0),d===void 0||d==="["&&o+2===r){Sd(t,d===void 0?new HE(c,i,e):new GE(c,i,e));break}else{let m=t.map[c];m===void 0&&(m=new VE(c),Sd(t,m)),t=m}}}class po{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const c=e.getActiveUniform(t,o),h=e.getUniformLocation(t,c.name);WE(c,h,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const c=t[s],h=n[c.id];h.needsUpdate!==!1&&c.setValue(e,h.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function Md(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const XE=37297;let jE=0;function qE(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const c=o+1;n.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return n.join(`
`)}const Ed=new wt;function YE(i){Nt._getMatrix(Ed,Nt.workingColorSpace,i);const e=`mat3( ${Ed.elements.map(t=>t.toFixed(4))} )`;switch(Nt.getTransfer(i)){case So:return[e,"LinearTransferOETF"];case Wt:return[e,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function wd(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const c=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+qE(i.getShaderSource(e),c)}else return s}function KE(i,e){const t=YE(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const $E={[uf]:"Linear",[hf]:"Reinhard",[df]:"Cineon",[Vc]:"ACESFilmic",[pf]:"AgX",[mf]:"Neutral",[ff]:"Custom"};function ZE(i,e){const t=$E[e];return t===void 0?(ft("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const to=new K;function JE(){Nt.getLuminanceCoefficients(to);const i=to.x.toFixed(4),e=to.y.toFixed(4),t=to.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function QE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function e2(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function t2(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let c=1;s.type===i.FLOAT_MAT2&&(c=2),s.type===i.FLOAT_MAT3&&(c=3),s.type===i.FLOAT_MAT4&&(c=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:c}}return t}function Ys(i){return i!==""}function Td(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ad(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const n2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(i){return i.replace(n2,i2)}function i2(i,e){const t=Ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Lc(t)}const r2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rd(i){return i.replace(r2,s2)}function s2(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Cd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const a2={[$s]:"SHADOWMAP_TYPE_PCF",[Xs]:"SHADOWMAP_TYPE_VSM"};function o2(i){return a2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const l2={[na]:"ENVMAP_MODE_REFRACTION"};function c2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":l2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const u2={[cf]:"ENVMAP_BLENDING_MULTIPLY",[Q1]:"ENVMAP_BLENDING_MIX",[ey]:"ENVMAP_BLENDING_ADD"};function h2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":u2[i.combine]||"ENVMAP_BLENDING_NONE"}function d2(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,c=t.fragmentShader;const h=o2(t),d=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=c2(t),m=h2(t),_=QE(t),v=e2(s),x=r.createProgram();let w,g,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ys).join(`
`),w.length>0&&(w+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ys).join(`
`),g.length>0&&(g+=`
`)):(w=[Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),g=[Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?Ct.tonemapping_pars_fragment:"",t.toneMapping!==ji?ZE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,KE("linearToOutputTexel",t.outputColorSpace),JE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ys).join(`
`)),o=Lc(o),o=Td(o,t),o=Ad(o,t),c=Lc(c),c=Td(c,t),c=Ad(c,t),o=Rd(o),c=Rd(c),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,w=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,g=["#define varying in",t.glslVersion===Eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const I=b+w+o,F=b+g+c,D=Md(r,r.VERTEX_SHADER,I),U=Md(r,r.FRAGMENT_SHADER,F);r.attachShader(x,D),r.attachShader(x,U),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function A(N){if(i.debug.checkShaderErrors){const q=r.getProgramInfoLog(x)||"",Y=r.getShaderInfoLog(D)||"",ie=r.getShaderInfoLog(U)||"",B=q.trim(),ne=Y.trim(),oe=ie.trim();let re=!0,Se=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(re=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,D,U);else{const ce=wd(r,D,"vertex"),de=wd(r,U,"fragment");Mt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+B+`
`+ce+`
`+de)}else B!==""?ft("WebGLProgram: Program Info Log:",B):(ne===""||oe==="")&&(Se=!1);Se&&(N.diagnostics={runnable:re,programLog:B,vertexShader:{log:ne,prefix:w},fragmentShader:{log:oe,prefix:g}})}r.deleteShader(D),r.deleteShader(U),M=new po(r,x),C=t2(r,x)}let M;this.getUniforms=function(){return M===void 0&&A(this),M};let C;this.getAttributes=function(){return C===void 0&&A(this),C};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=r.getProgramParameter(x,XE)),H},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jE++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=D,this.fragmentShader=U,this}let f2=0;class p2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new m2(e),t.set(e,n)),n}}class m2{constructor(e){this.id=f2++,this.code=e,this.usedTimes=0}}function _2(i){return i===Ur||i===bo||i===xo}function g2(i,e,t,n,r,s){const o=new If,c=new p2,h=new Set,d=[],f=new Map,m=n.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return h.add(M),M===0?"uv":`uv${M}`}function x(M,C,H,N,q,Y){const ie=N.fog,B=q.geometry,ne=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,oe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,re=e.get(M.envMap||ne,oe),Se=_[M.type];let ce=n.precision;M.precision!==null&&(ce=n.getMaxPrecision(M.precision),ce!==M.precision&&ft("WebGLProgram.getParameters:",M.precision,"not supported, using",ce,"instead."));const de=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ve=de!==void 0?de.length:0;let Ye=0;B.morphAttributes.position!==void 0&&(Ye=1),B.morphAttributes.normal!==void 0&&(Ye=2),B.morphAttributes.color!==void 0&&(Ye=3);let rt,ee,xe,ze;if(Se){const je=Si[Se];rt=je.vertexShader,ee=je.fragmentShader}else{rt=M.vertexShader,ee=M.fragmentShader;const je=c.getVertexShaderStage(M),Tt=c.getFragmentShaderStage(M);c.update(M,je,Tt),xe=je.id,ze=Tt.id}const et=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),Le=q.isInstancedMesh===!0,Ft=q.isBatchedMesh===!0,lt=!!M.map,nt=!!M.matcap,pe=!!re,me=pe&&re.isPMREMTexture===!0,Me=!!M.aoMap,Ke=!!M.lightMap,$e=!!M.bumpMap&&M.wireframe===!1,Re=!!M.normalMap,Ee=!!M.displacementMap,ut=!!M.emissiveMap,xt=!!M.metalnessMap,ot=!!M.roughnessMap,pt=M.anisotropy>0,V=M.clearcoat>0,at=M.diffuseRoughness>0,Je=M.dispersion>0,yt=M.retroreflectivity>0,He=M.iridescence>0,jt=M.sheen>0,ct=M.transmission>0,_t=pt&&!!M.anisotropyMap,O=V&&!!M.clearcoatMap,P=V&&!!M.clearcoatNormalMap,se=V&&!!M.clearcoatRoughnessMap,Ce=at&&!!M.diffuseRoughnessMap,ye=He&&!!M.iridescenceMap,Be=He&&!!M.iridescenceThicknessMap,We=jt&&!!M.sheenColorMap,fe=jt&&!!M.sheenRoughnessMap,_e=!!M.specularMap,ke=!!M.specularColorMap,W=!!M.specularIntensityMap,X=ct&&!!M.transmissionMap,G=ct&&!!M.thicknessMap,Ie=!!M.gradientMap,Ne=!!M.alphaMap,Fe=M.alphaTest>0,tt=!!M.alphaHash,gt=!!M.extensions;let Te=ji;M.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Te=i.toneMapping);const qe=me?re.isCompressedCubeTexture?re.image[0].mipmaps:re.mipmaps:null,St={shaderID:Se,shaderType:M.type,shaderName:M.name,vertexShader:rt,fragmentShader:ee,defines:M.defines,customVertexShaderID:xe,customFragmentShaderID:ze,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:ce,batching:Ft,batchingColor:Ft&&q._colorsTexture!==null,instancing:Le,instancingColor:Le&&q.instanceColor!==null,instancingMorph:Le&&q.morphTexture!==null,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Nt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:lt,matcap:nt,envMap:pe,envMapMode:pe&&re.mapping,envMapPMREM:me,envMapMaxLod:me?qe.length-1:null,envMapSize:me?qe[0].width:null,aoMap:Me,lightMap:Ke,bumpMap:$e,normalMap:Re,displacementMap:Ee,emissiveMap:ut,normalMapObjectSpace:Re&&M.normalMapType===sy,normalMapTangentSpace:Re&&M.normalMapType===Ac,packedNormalMap:Re&&M.normalMapType===Ac&&_2(M.normalMap.format),metalnessMap:xt,roughnessMap:ot,anisotropy:pt,anisotropyMap:_t,clearcoat:V,clearcoatMap:O,clearcoatNormalMap:P,clearcoatRoughnessMap:se,diffuseRoughness:at,diffuseRoughnessMap:Ce,dispersion:Je,retroreflection:yt,iridescence:He,iridescenceMap:ye,iridescenceThicknessMap:Be,sheen:jt,sheenColorMap:We,sheenRoughnessMap:fe,specularMap:_e,specularColorMap:ke,specularIntensityMap:W,transmission:ct,transmissionMap:X,thicknessMap:G,gradientMap:Ie,opaque:M.transparent===!1&&M.blending===Zs&&M.alphaToCoverage===!1,alphaMap:Ne,alphaTest:Fe,alphaHash:tt,combine:M.combine,mapUv:lt&&v(M.map.channel),aoMapUv:Me&&v(M.aoMap.channel),lightMapUv:Ke&&v(M.lightMap.channel),bumpMapUv:$e&&v(M.bumpMap.channel),normalMapUv:Re&&v(M.normalMap.channel),displacementMapUv:Ee&&v(M.displacementMap.channel),emissiveMapUv:ut&&v(M.emissiveMap.channel),metalnessMapUv:xt&&v(M.metalnessMap.channel),roughnessMapUv:ot&&v(M.roughnessMap.channel),anisotropyMapUv:_t&&v(M.anisotropyMap.channel),clearcoatMapUv:O&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:P&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&v(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&v(M.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:We&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:fe&&v(M.sheenRoughnessMap.channel),specularMapUv:_e&&v(M.specularMap.channel),specularColorMapUv:ke&&v(M.specularColorMap.channel),specularIntensityMapUv:W&&v(M.specularIntensityMap.channel),transmissionMapUv:X&&v(M.transmissionMap.channel),thicknessMapUv:G&&v(M.thicknessMap.channel),alphaMapUv:Ne&&v(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Re||pt),vertexNormals:!!B.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!B.attributes.uv&&(lt||Ne),fog:!!ie,useFog:M.fog===!0,fogExp2:!!ie&&ie.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||B.attributes.normal===void 0&&Re===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:le,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Ye,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:Y.filter(je=>je.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:Te,decodeVideoTexture:lt&&M.map.isVideoTexture===!0&&Nt.getTransfer(M.map.colorSpace)===Wt,decodeVideoTextureEmissive:ut&&M.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(M.emissiveMap.colorSpace)===Wt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Vn,flipSided:M.side===Wn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:gt&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&M.extensions.multiDraw===!0||Ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return St.vertexUv1s=h.has(1),St.vertexUv2s=h.has(2),St.vertexUv3s=h.has(3),h.clear(),St}function w(M){const C=[];if(M.shaderID?C.push(M.shaderID):(C.push(M.customVertexShaderID),C.push(M.customFragmentShaderID)),M.defines!==void 0)for(const H in M.defines)C.push(H),C.push(M.defines[H]);return M.isRawShaderMaterial===!1&&(g(C,M),b(C,M),C.push(i.outputColorSpace)),C.push(M.customProgramCacheKey),C.join()}function g(M,C){M.push(C.precision),M.push(C.outputColorSpace),M.push(C.envMapMode),M.push(C.envMapPMREM),M.push(C.envMapMaxLod),M.push(C.envMapSize),M.push(C.mapUv),M.push(C.alphaMapUv),M.push(C.lightMapUv),M.push(C.aoMapUv),M.push(C.bumpMapUv),M.push(C.normalMapUv),M.push(C.displacementMapUv),M.push(C.emissiveMapUv),M.push(C.metalnessMapUv),M.push(C.roughnessMapUv),M.push(C.anisotropyMapUv),M.push(C.clearcoatMapUv),M.push(C.clearcoatNormalMapUv),M.push(C.clearcoatRoughnessMapUv),M.push(C.diffuseRoughnessMapUv),M.push(C.iridescenceMapUv),M.push(C.iridescenceThicknessMapUv),M.push(C.sheenColorMapUv),M.push(C.sheenRoughnessMapUv),M.push(C.specularMapUv),M.push(C.specularColorMapUv),M.push(C.specularIntensityMapUv),M.push(C.transmissionMapUv),M.push(C.thicknessMapUv),M.push(C.combine),M.push(C.fogExp2),M.push(C.sizeAttenuation),M.push(C.morphTargetsCount),M.push(C.numSunLights),M.push(C.numDirLights),M.push(C.numPointLights),M.push(C.numSpotLights),M.push(C.numSpotLightMaps),M.push(C.numHemiLights),M.push(C.numRectAreaLights),M.push(C.numSunLightShadows),M.push(C.numDirLightShadows),M.push(C.numPointLightShadows),M.push(C.numSpotLightShadows),M.push(C.numSpotLightShadowsWithMaps),M.push(C.numLightProbes),M.push(C.numLightProbeGrids),M.push(C.shadowMapType),M.push(C.toneMapping),M.push(C.numClippingPlanes),M.push(C.numClipIntersection),M.push(C.depthPacking)}function b(M,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.diffuseRoughness&&o.enable(25),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function I(M){const C=_[M.type];let H;if(C){const N=Si[C];H=ub.clone(N.uniforms)}else H=M.uniforms;return H}function F(M,C){let H=f.get(C);return H!==void 0?++H.usedTimes:(H=new d2(i,C,M,r),d.push(H),f.set(C,H)),H}function D(M){if(--M.usedTimes===0){const C=d.indexOf(M);d[C]=d[d.length-1],d.pop(),f.delete(M.cacheKey),M.destroy()}}function U(M){c.remove(M)}function A(){c.dispose()}return{getParameters:x,getProgramCacheKey:w,getUniforms:I,acquireProgram:F,releaseProgram:D,releaseShaderCache:U,programs:d,dispose:A}}function v2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let c=i.get(o);return c===void 0&&(c={},i.set(o,c)),c}function n(o){i.delete(o)}function r(o,c,h){i.get(o)[c]=h}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function y2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Pd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ld(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(_){let v=0;return _.isInstancedMesh&&(v+=2),_.isSkinnedMesh&&(v+=1),v}function c(_,v,x,w,g,b){let I=i[e];return I===void 0?(I={id:_.id,object:_,geometry:v,material:x,materialVariant:o(_),groupOrder:w,renderOrder:_.renderOrder,z:g,group:b},i[e]=I):(I.id=_.id,I.object=_,I.geometry=v,I.material=x,I.materialVariant=o(_),I.groupOrder=w,I.renderOrder=_.renderOrder,I.z=g,I.group=b),e++,I}function h(_,v,x,w,g,b,I){I.reversedDepth===!0&&(g=-g);const F=c(_,v,x,w,g,b);x.transmission>0?n.push(F):x.transparent===!0?r.push(F):t.push(F)}function d(_,v,x,w,g,b){const I=c(_,v,x,w,g,b);x.transmission>0?n.unshift(I):x.transparent===!0?r.unshift(I):t.unshift(I)}function f(_,v){t.length>1&&t.sort(_||y2),n.length>1&&n.sort(v||Pd),r.length>1&&r.sort(v||Pd)}function m(){for(let _=e,v=i.length;_<v;_++){const x=i[_];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:h,unshift:d,finish:m,sort:f}}function b2(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new Ld,i.set(n,[o])):r>=s.length?(o=new Ld,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function x2(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new K,color:new vt};break;case"SpotLight":t={position:new K,direction:new K,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new K,halfWidth:new K,halfHeight:new K};break}return i[e.id]=t,t}}}function S2(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let M2=0;function E2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function w2(i){const e=new x2,t=S2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new K);const r=new K,s=new Et,o=new Et;function c(d){let f=0,m=0,_=0;for(let Y=0;Y<9;Y++)n.probe[Y].set(0,0,0);let v=0,x=0,w=0,g=0,b=0,I=0,F=0,D=0,U=0,A=0,M=0,C=0,H=0,N=0;d.sort(E2);for(let Y=0,ie=d.length;Y<ie;Y++){const B=d[Y],ne=B.color,oe=B.intensity,re=B.distance;let Se=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===Ur?Se=B.shadow.map.texture:Se=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)f+=ne.r*oe,m+=ne.g*oe,_+=ne.b*oe;else if(B.isLightProbe){for(let ce=0;ce<9;ce++)n.probe[ce].addScaledVector(B.sh.coefficients[ce],oe);N++}else if(B.isSunLight){const ce=e.get(B);if(ce.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const de=B.shadow,ve=t.get(B);ve.shadowIntensity=de.intensity,ve.shadowBias=de.bias,ve.shadowNormalBias=de.normalBias,ve.shadowRadius=de.radius,ve.shadowMapSize.copy(de.mapSize).multiply(de.getFrameExtents()),n.sunShadow[x]=ve,n.sunShadowMap[x]=Se;const Ye=de.getViewportCount();for(let rt=0;rt<Ye;rt++)n.sunShadowMatrix[w+rt]=de.getMatrix(rt),n.sunShadowCascade[w+rt]=de._cascadeData[rt];w+=Ye,x++}n.sun[v]=ce,v++}else if(B.isDirectionalLight){const ce=e.get(B);if(ce.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const de=B.shadow,ve=t.get(B);ve.shadowIntensity=de.intensity,ve.shadowBias=de.bias,ve.shadowNormalBias=de.normalBias,ve.shadowRadius=de.radius,ve.shadowMapSize=de.mapSize,n.directionalShadow[g]=ve,n.directionalShadowMap[g]=Se,n.directionalShadowMatrix[g]=B.shadow.matrix,U++}n.directional[g]=ce,g++}else if(B.isSpotLight){const ce=e.get(B);ce.position.setFromMatrixPosition(B.matrixWorld),ce.color.copy(ne).multiplyScalar(oe),ce.distance=re,ce.coneCos=Math.cos(B.angle),ce.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),ce.decay=B.decay,n.spot[I]=ce;const de=B.shadow;if(B.map&&(n.spotLightMap[C]=B.map,C++,de.updateMatrices(B),B.castShadow&&H++),n.spotLightMatrix[I]=de.matrix,B.castShadow){const ve=t.get(B);ve.shadowIntensity=de.intensity,ve.shadowBias=de.bias,ve.shadowNormalBias=de.normalBias,ve.shadowRadius=de.radius,ve.shadowMapSize=de.mapSize,n.spotShadow[I]=ve,n.spotShadowMap[I]=Se,M++}I++}else if(B.isRectAreaLight){const ce=e.get(B);ce.color.copy(ne).multiplyScalar(oe),ce.halfWidth.set(B.width*.5,0,0),ce.halfHeight.set(0,B.height*.5,0),n.rectArea[F]=ce,F++}else if(B.isPointLight){const ce=e.get(B);if(ce.color.copy(B.color).multiplyScalar(B.intensity),ce.distance=B.distance,ce.decay=B.decay,B.castShadow){const de=B.shadow,ve=t.get(B);ve.shadowIntensity=de.intensity,ve.shadowBias=de.bias,ve.shadowNormalBias=de.normalBias,ve.shadowRadius=de.radius,ve.shadowMapSize=de.mapSize,ve.shadowCameraNear=de.camera.near,ve.shadowCameraFar=de.camera.far,n.pointShadow[b]=ve,n.pointShadowMap[b]=Se,n.pointShadowMatrix[b]=B.shadow.matrix,A++}n.point[b]=ce,b++}else if(B.isHemisphereLight){const ce=e.get(B);ce.skyColor.copy(B.color).multiplyScalar(oe),ce.groundColor.copy(B.groundColor).multiplyScalar(oe),n.hemi[D]=ce,D++}}F>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ze.LTC_FLOAT_1,n.rectAreaLTC2=Ze.LTC_FLOAT_2):(n.rectAreaLTC1=Ze.LTC_HALF_1,n.rectAreaLTC2=Ze.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=m,n.ambient[2]=_;const q=n.hash;(q.sunLength!==v||q.directionalLength!==g||q.pointLength!==b||q.spotLength!==I||q.rectAreaLength!==F||q.hemiLength!==D||q.numSunShadows!==x||q.numDirectionalShadows!==U||q.numPointShadows!==A||q.numSpotShadows!==M||q.numSpotMaps!==C||q.numLightProbes!==N)&&(n.sun.length=v,n.directional.length=g,n.spot.length=I,n.rectArea.length=F,n.point.length=b,n.hemi.length=D,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.directionalShadowMatrix.length=U,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+C-H,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=H,n.numLightProbes=N,q.sunLength=v,q.directionalLength=g,q.pointLength=b,q.spotLength=I,q.rectAreaLength=F,q.hemiLength=D,q.numSunShadows=x,q.numDirectionalShadows=U,q.numPointShadows=A,q.numSpotShadows=M,q.numSpotMaps=C,q.numLightProbes=N,n.version=M2++)}function h(d,f){let m=0,_=0,v=0,x=0,w=0,g=0;const b=f.matrixWorldInverse;for(let I=0,F=d.length;I<F;I++){const D=d[I];if(D.isSunLight){const U=n.sun[m];U.direction.setFromMatrixPosition(D.matrixWorld),U.direction.transformDirection(b),m++}else if(D.isDirectionalLight){const U=n.directional[_];U.direction.setFromMatrixPosition(D.matrixWorld),r.setFromMatrixPosition(D.target.matrixWorld),U.direction.sub(r),U.direction.transformDirection(b),_++}else if(D.isSpotLight){const U=n.spot[x];U.position.setFromMatrixPosition(D.matrixWorld),U.position.applyMatrix4(b),U.direction.setFromMatrixPosition(D.matrixWorld),r.setFromMatrixPosition(D.target.matrixWorld),U.direction.sub(r),U.direction.transformDirection(b),x++}else if(D.isRectAreaLight){const U=n.rectArea[w];U.position.setFromMatrixPosition(D.matrixWorld),U.position.applyMatrix4(b),o.identity(),s.copy(D.matrixWorld),s.premultiply(b),o.extractRotation(s),U.halfWidth.set(D.width*.5,0,0),U.halfHeight.set(0,D.height*.5,0),U.halfWidth.applyMatrix4(o),U.halfHeight.applyMatrix4(o),w++}else if(D.isPointLight){const U=n.point[v];U.position.setFromMatrixPosition(D.matrixWorld),U.position.applyMatrix4(b),v++}else if(D.isHemisphereLight){const U=n.hemi[g];U.direction.setFromMatrixPosition(D.matrixWorld),U.direction.transformDirection(b),g++}}}return{setup:c,setupView:h,state:n}}function Id(i){const e=new w2(i),t=[],n=[],r=[];function s(m){f.camera=m,t.length=0,n.length=0,r.length=0}function o(m){m.isLightProbeGrid?r.push(m):t.push(m)}function c(m){n.push(m)}function h(){e.setup(t),r.sort((m,_)=>m.priority-_.priority||m.id-_.id)}function d(m){e.setupView(t,m)}const f={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:h,setupLightsView:d,pushLight:o,pushShadow:c}}function T2(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let c;return o===void 0?(c=new Id(i),e.set(r,[c])):s>=o.length?(c=new Id(i),o.push(c)):c=o[s],c}function n(){e=new WeakMap}return{get:t,dispose:n}}const A2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,C2=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],P2=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Dd=new Et,Bs=new K,Pl=new K;function L2(i,e,t){let n=new la;const r=new bt,s=new bt,o=new Kt,c=new pb,h=new mb,d={},f=t.maxTextureSize,m={[ur]:Wn,[Wn]:ur,[Vn]:Vn},_=new Or({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:A2,fragmentShader:R2}),v=_.clone();v.defines.HORIZONTAL_PASS=1;const x=new kn;x.setAttribute("position",new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Zn(x,_),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$s;let b=this.type;this.render=function(A,M,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===N1&&(ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$s);const H=i.getRenderTarget(),N=i.getActiveCubeFace(),q=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(ss),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const ie=b!==this.type;ie&&M.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(ne=>ne.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,ne=A.length;B<ne;B++){const oe=A[B],re=oe.shadow;if(re===void 0){ft("WebGLShadowMap:",oe,"has no shadow.");continue}if(re.autoUpdate===!1&&re.needsUpdate===!1)continue;r.copy(re.mapSize);const Se=re.getFrameExtents();r.multiply(Se),s.copy(re.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/Se.x),r.x=s.x*Se.x,re.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/Se.y),r.y=s.y*Se.y,re.mapSize.y=s.y));const ce=i.state.buffers.depth.getReversed();if(re.camera._reversedDepth=ce,re.map===null||ie===!0){if(re.map!==null&&(re.map.depthTexture!==null&&(re.map.depthTexture.dispose(),re.map.depthTexture=null),re.map.dispose()),this.type===Xs){if(oe.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}re.map=new di(r.x,r.y,{format:Ur,type:Ci,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),re.map.texture.name=oe.name+".shadowMap",re.map.depthTexture=new ps(r.x,r.y,ti),re.map.depthTexture.name=oe.name+".shadowMapDepth",re.map.depthTexture.format=hr,re.map.depthTexture.compareFunction=null,re.map.depthTexture.minFilter=dn,re.map.depthTexture.magFilter=dn}else oe.isPointLight?(re.map=new du(r.x),re.map.depthTexture=new zf(r.x,Ri)):(re.map=new di(r.x,r.y),re.map.depthTexture=new ps(r.x,r.y,Ri)),re.map.depthTexture.name=oe.name+".shadowMap",re.map.depthTexture.format=hr,this.type===$s?(re.map.depthTexture.compareFunction=ce?Tf:wf,re.map.depthTexture.minFilter=Mn,re.map.depthTexture.magFilter=Mn):(re.map.depthTexture.compareFunction=null,re.map.depthTexture.minFilter=dn,re.map.depthTexture.magFilter=dn);re.camera.updateProjectionMatrix()}re.map.isWebGLCubeRenderTarget!==!0&&(re.map.width!==r.x||re.map.height!==r.y)&&re.map.setSize(r.x,r.y);const de=re.map.isWebGLCubeRenderTarget?6:re.getViewportCount();oe.isPointLight!==!0&&re.updateMatrices(oe,C);const ve=(re.camera.layers.mask&4294967294)!==0?re.camera.layers:C.layers;for(let Ye=0;Ye<de;Ye++){const rt=re.getCamera(Ye);if(oe.isPointLight){const ee=re.camera,xe=re.matrix,ze=oe.distance||ee.far;ze!==ee.far&&(ee.far=ze,ee.updateProjectionMatrix()),Bs.setFromMatrixPosition(oe.matrixWorld),ee.position.copy(Bs),Pl.copy(ee.position),Pl.add(C2[Ye]),ee.up.copy(P2[Ye]),ee.lookAt(Pl),ee.updateMatrixWorld(),xe.makeTranslation(-Bs.x,-Bs.y,-Bs.z),Dd.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),re._frustum.setFromProjectionMatrix(Dd,ee.coordinateSystem,ee.reversedDepth)}if(re.map.isWebGLCubeRenderTarget)i.setRenderTarget(re.map,Ye),i.clear();else{Ye===0&&(i.setRenderTarget(re.map),i.clear());const ee=re.getViewport(Ye);o.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),Y.viewport(o)}n=re.getFrustum(Ye),D(M,C,rt,oe,ve,this.type)}re.isPointLightShadow!==!0&&this.type===Xs&&I(re,C),re.needsUpdate=!1}b=this.type,g.needsUpdate=!1,i.setRenderTarget(H,N,q)};function I(A,M){const C=e.update(w);_.defines.VSM_SAMPLES!==A.blurSamples&&(_.defines.VSM_SAMPLES=A.blurSamples,v.defines.VSM_SAMPLES=A.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),A.mapPass===null?A.mapPass=new di(r.x,r.y,{format:Ur,type:Ci}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),_.uniforms.shadow_pass.value=A.map.depthTexture,_.uniforms.resolution.value.set(A.map.width,A.map.height),_.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(M,null,C,_,w,null),v.uniforms.shadow_pass.value=A.mapPass.texture,v.uniforms.resolution.value.set(A.map.width,A.map.height),v.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(M,null,C,v,w,null)}function F(A,M,C,H){let N=null;const q=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(q!==void 0)N=q;else if(N=C.isPointLight===!0?h:c,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const Y=N.uuid,ie=M.uuid;let B=d[Y];B===void 0&&(B={},d[Y]=B);let ne=B[ie];ne===void 0&&(ne=N.clone(),B[ie]=ne,M.addEventListener("dispose",U)),N=ne}if(N.visible=M.visible,N.wireframe=M.wireframe,H===Xs?N.side=M.shadowSide!==null?M.shadowSide:M.side:N.side=M.shadowSide!==null?M.shadowSide:m[M.side],N.alphaMap=M.alphaMap,N.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,N.map=M.map,N.clipShadows=M.clipShadows,N.clippingPlanes=M.clippingPlanes,N.clipIntersection=M.clipIntersection,N.displacementMap=M.displacementMap,N.displacementScale=M.displacementScale,N.displacementBias=M.displacementBias,N.wireframeLinewidth=M.wireframeLinewidth,N.linewidth=M.linewidth,C.isPointLight===!0&&N.isMeshDistanceMaterial===!0){const Y=i.properties.get(N);Y.light=C}return N}function D(A,M,C,H,N,q){if(A.visible===!1)return;if(A.layers.test(N)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&q===Xs)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const B=e.update(A),ne=A.material;if(Array.isArray(ne)){const oe=B.groups;for(let re=0,Se=oe.length;re<Se;re++){const ce=oe[re],de=ne[ce.materialIndex];if(de&&de.visible){const ve=F(A,de,H,q);A.onBeforeShadow(i,A,M,C,B,ve,ce),i.renderBufferDirect(C,null,B,ve,A,ce),A.onAfterShadow(i,A,M,C,B,ve,ce)}}}else if(ne.visible){const oe=F(A,ne,H,q);A.onBeforeShadow(i,A,M,C,B,oe,null),i.renderBufferDirect(C,null,B,oe,A,null),A.onAfterShadow(i,A,M,C,B,oe,null)}}const ie=A.children;for(let B=0,ne=ie.length;B<ne;B++)D(ie[B],M,C,H,N,q)}function U(A){A.target.removeEventListener("dispose",U);for(const C in d){const H=d[C],N=A.target.uuid;N in H&&(H[N].dispose(),delete H[N])}}}function I2(i,e){function t(){let W=!1;const X=new Kt;let G=null;const Ie=new Kt(0,0,0,0);return{setMask:function(Ne){G!==Ne&&!W&&(i.colorMask(Ne,Ne,Ne,Ne),G=Ne)},setLocked:function(Ne){W=Ne},setClear:function(Ne,Fe,tt,gt,Te){Te===!0&&(Ne*=gt,Fe*=gt,tt*=gt),X.set(Ne,Fe,tt,gt),Ie.equals(X)===!1&&(i.clearColor(Ne,Fe,tt,gt),Ie.copy(X))},reset:function(){W=!1,G=null,Ie.set(-1,0,0,0)}}}function n(){let W=!1,X=!1,G=null,Ie=null,Ne=null;return{setReversed:function(Fe){if(X!==Fe){const tt=e.get("EXT_clip_control");Fe?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),X=Fe;const gt=Ne;Ne=null,this.setClear(gt)}},getReversed:function(){return X},setTest:function(Fe){Fe?le(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(Fe){G!==Fe&&!W&&(i.depthMask(Fe),G=Fe)},setFunc:function(Fe){if(X&&(Fe=_y[Fe]),Ie!==Fe){switch(Fe){case Vl:i.depthFunc(i.NEVER);break;case Wl:i.depthFunc(i.ALWAYS);break;case Xl:i.depthFunc(i.LESS);break;case ta:i.depthFunc(i.LEQUAL);break;case jl:i.depthFunc(i.EQUAL);break;case ql:i.depthFunc(i.GEQUAL);break;case Yl:i.depthFunc(i.GREATER);break;case Kl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=Fe}},setLocked:function(Fe){W=Fe},setClear:function(Fe){Ne!==Fe&&(Ne=Fe,X&&(Fe=1-Fe),i.clearDepth(Fe))},reset:function(){W=!1,G=null,Ie=null,Ne=null,X=!1}}}function r(){let W=!1,X=null,G=null,Ie=null,Ne=null,Fe=null,tt=null,gt=null,Te=null;return{setTest:function(qe){W||(qe?le(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(qe){X!==qe&&!W&&(i.stencilMask(qe),X=qe)},setFunc:function(qe,St,je){(G!==qe||Ie!==St||Ne!==je)&&(i.stencilFunc(qe,St,je),G=qe,Ie=St,Ne=je)},setOp:function(qe,St,je){(Fe!==qe||tt!==St||gt!==je)&&(i.stencilOp(qe,St,je),Fe=qe,tt=St,gt=je)},setLocked:function(qe){W=qe},setClear:function(qe){Te!==qe&&(i.clearStencil(qe),Te=qe)},reset:function(){W=!1,X=null,G=null,Ie=null,Ne=null,Fe=null,tt=null,gt=null,Te=null}}}const s=new t,o=new n,c=new r;let h={};const d=new WeakMap;let f={},m={},_={},v=new WeakMap,x=[],w=null,g=!1,b=null,I=null,F=null,D=null,U=null,A=null,M=null,C=new vt(0,0,0),H=0,N=!1,q=null,Y=null,ie=null,B=null,ne=null;const oe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let re=!1,Se=0;const ce=i.getParameter(i.VERSION);ce.indexOf("WebGL")!==-1?(Se=parseFloat(/^WebGL (\d)/.exec(ce)[1]),re=Se>=1):ce.indexOf("OpenGL ES")!==-1&&(Se=parseFloat(/^OpenGL ES (\d)/.exec(ce)[1]),re=Se>=2);let de=null,ve={};const Ye=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),ee=new Kt().fromArray(Ye),xe=new Kt().fromArray(rt);function ze(W,X,G,Ie){const Ne=new Uint8Array(4),Fe=i.createTexture();i.bindTexture(W,Fe),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<G;tt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,Ne):i.texImage2D(X+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ne);return Fe}const et={};et[i.TEXTURE_2D]=ze(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),c.setClear(0),le(i.DEPTH_TEST),o.setFunc(ta),$e(!1),Re(mh),le(i.CULL_FACE),Me(ss);function le(W){f[W]!==!0&&(i.enable(W),f[W]=!0)}function Le(W){f[W]!==!1&&(i.disable(W),f[W]=!1)}function Ft(W,X){return _[W]!==X?(i.bindFramebuffer(W,X),_[W]=X,W===i.DRAW_FRAMEBUFFER&&(_[i.FRAMEBUFFER]=X),W===i.FRAMEBUFFER&&(_[i.DRAW_FRAMEBUFFER]=X),!0):!1}function lt(W,X){let G=x,Ie=!1;if(W){G=v.get(X),G===void 0&&(G=[],v.set(X,G));const Ne=W.textures;if(G.length!==Ne.length||G[0]!==i.COLOR_ATTACHMENT0){for(let Fe=0,tt=Ne.length;Fe<tt;Fe++)G[Fe]=i.COLOR_ATTACHMENT0+Fe;G.length=Ne.length,Ie=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(G)}function nt(W){return w!==W?(i.useProgram(W),w=W,!0):!1}const pe={[ns]:i.FUNC_ADD,[U1]:i.FUNC_SUBTRACT,[O1]:i.FUNC_REVERSE_SUBTRACT};pe[k1]=i.MIN,pe[B1]=i.MAX;const me={[z1]:i.ZERO,[H1]:i.ONE,[G1]:i.SRC_COLOR,[of]:i.SRC_ALPHA,[Y1]:i.SRC_ALPHA_SATURATE,[j1]:i.DST_COLOR,[W1]:i.DST_ALPHA,[V1]:i.ONE_MINUS_SRC_COLOR,[lf]:i.ONE_MINUS_SRC_ALPHA,[q1]:i.ONE_MINUS_DST_COLOR,[X1]:i.ONE_MINUS_DST_ALPHA,[K1]:i.CONSTANT_COLOR,[$1]:i.ONE_MINUS_CONSTANT_COLOR,[Z1]:i.CONSTANT_ALPHA,[J1]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(W,X,G,Ie,Ne,Fe,tt,gt,Te,qe){if(W===ss){g===!0&&(Le(i.BLEND),g=!1);return}if(g===!1&&(le(i.BLEND),g=!0),W!==F1){if(W!==b||qe!==N){if((I!==ns||U!==ns)&&(i.blendEquation(i.FUNC_ADD),I=ns,U=ns),qe)switch(W){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _h:i.blendFunc(i.ONE,i.ONE);break;case gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Mt("WebGLState: Invalid blending: ",W);break}else switch(W){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _h:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gh:Mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vh:Mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Mt("WebGLState: Invalid blending: ",W);break}F=null,D=null,A=null,M=null,C.set(0,0,0),H=0,b=W,N=qe}return}Ne=Ne||X,Fe=Fe||G,tt=tt||Ie,(X!==I||Ne!==U)&&(i.blendEquationSeparate(pe[X],pe[Ne]),I=X,U=Ne),(G!==F||Ie!==D||Fe!==A||tt!==M)&&(i.blendFuncSeparate(me[G],me[Ie],me[Fe],me[tt]),F=G,D=Ie,A=Fe,M=tt),(gt.equals(C)===!1||Te!==H)&&(i.blendColor(gt.r,gt.g,gt.b,Te),C.copy(gt),H=Te),b=W,N=!1}function Ke(W,X){W.side===Vn?Le(i.CULL_FACE):le(i.CULL_FACE);let G=W.side===Wn;X&&(G=!G),$e(G),W.blending===Zs&&W.transparent===!1?Me(ss):Me(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),s.setMask(W.colorWrite);const Ie=W.stencilWrite;c.setTest(Ie),Ie&&(c.setMask(W.stencilWriteMask),c.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),c.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),ut(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function $e(W){q!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),q=W)}function Re(W){W!==I1?(le(i.CULL_FACE),W!==Y&&(W===mh?i.cullFace(i.BACK):W===D1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),Y=W}function Ee(W){W!==ie&&(re&&i.lineWidth(W),ie=W)}function ut(W,X,G){W?(le(i.POLYGON_OFFSET_FILL),(B!==X||ne!==G)&&(B=X,ne=G,o.getReversed()&&(X=-X,G=-G),i.polygonOffset(X,G))):Le(i.POLYGON_OFFSET_FILL)}function xt(W){W?le(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function ot(W){W===void 0&&(W=i.TEXTURE0+oe-1),de!==W&&(i.activeTexture(W),de=W)}function pt(W,X,G){G===void 0&&(de===null?G=i.TEXTURE0+oe-1:G=de);let Ie=ve[G];Ie===void 0&&(Ie={type:void 0,texture:void 0},ve[G]=Ie),(Ie.type!==W||Ie.texture!==X)&&(de!==G&&(i.activeTexture(G),de=G),i.bindTexture(W,X||et[W]),Ie.type=W,Ie.texture=X)}function V(){const W=ve[de];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function at(){try{i.compressedTexImage2D(...arguments)}catch(W){Mt("WebGLState:",W)}}function Je(){try{i.compressedTexImage3D(...arguments)}catch(W){Mt("WebGLState:",W)}}function yt(){try{i.texSubImage2D(...arguments)}catch(W){Mt("WebGLState:",W)}}function He(){try{i.texSubImage3D(...arguments)}catch(W){Mt("WebGLState:",W)}}function jt(){try{i.compressedTexSubImage2D(...arguments)}catch(W){Mt("WebGLState:",W)}}function ct(){try{i.compressedTexSubImage3D(...arguments)}catch(W){Mt("WebGLState:",W)}}function _t(){try{i.texStorage2D(...arguments)}catch(W){Mt("WebGLState:",W)}}function O(){try{i.texStorage3D(...arguments)}catch(W){Mt("WebGLState:",W)}}function P(){try{i.texImage2D(...arguments)}catch(W){Mt("WebGLState:",W)}}function se(){try{i.texImage3D(...arguments)}catch(W){Mt("WebGLState:",W)}}function Ce(W){return m[W]!==void 0?m[W]:i.getParameter(W)}function ye(W,X){m[W]!==X&&(i.pixelStorei(W,X),m[W]=X)}function Be(W){ee.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),ee.copy(W))}function We(W){xe.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),xe.copy(W))}function fe(W,X){let G=d.get(X);G===void 0&&(G=new WeakMap,d.set(X,G));let Ie=G.get(W);Ie===void 0&&(Ie=i.getUniformBlockIndex(X,W.name),i.uniformBlockBinding(X,Ie,Ie),G.set(W,Ie))}function _e(W,X,G){const Ne=d.get(X).get(W);h[Ne]!==G&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ne,G),h[Ne]=G)}function ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},m={},de=null,ve={},_={},h={},v=new WeakMap,x=[],w=null,g=!1,b=null,I=null,F=null,D=null,U=null,A=null,M=null,C=new vt(0,0,0),H=0,N=!1,q=null,Y=null,ie=null,B=null,ne=null,ee.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),c.reset()}return{buffers:{color:s,depth:o,stencil:c},enable:le,disable:Le,bindFramebuffer:Ft,drawBuffers:lt,useProgram:nt,setBlending:Me,setMaterial:Ke,setFlipSided:$e,setCullFace:Re,setLineWidth:Ee,setPolygonOffset:ut,setScissorTest:xt,activeTexture:ot,bindTexture:pt,unbindTexture:V,compressedTexImage2D:at,compressedTexImage3D:Je,texImage2D:P,texImage3D:se,pixelStorei:ye,getParameter:Ce,updateUBOMapping:fe,uniformBlockBinding:_e,texStorage2D:_t,texStorage3D:O,texSubImage2D:yt,texSubImage3D:He,compressedTexSubImage2D:jt,compressedTexSubImage3D:ct,scissor:Be,viewport:We,reset:ke}}function D2(i,e,t,n,r,s,o){const c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new bt,f=new WeakMap,m=new Set;let _;const v=new WeakMap,x=new Set,w=new FinalizationRegistry(O=>x.delete(O));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(O,P){return g?new OffscreenCanvas(O,P):oa("canvas")}function I(O,P,se){let Ce=1;const ye=_t(O);if((ye.width>se||ye.height>se)&&(Ce=se/Math.max(ye.width,ye.height)),Ce<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const Be=Math.floor(Ce*ye.width),We=Math.floor(Ce*ye.height);_===void 0&&(_=b(Be,We));const fe=P?b(Be,We):_;return fe.width=Be,fe.height=We,fe.getContext("2d").drawImage(O,0,0,Be,We),ft("WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+Be+"x"+We+")."),fe}else return"data"in O&&ft("WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),O;return O}function F(O){return O.generateMipmaps}function D(O){i.generateMipmap(O)}function U(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(O,P,se,Ce,ye,Be=!1){if(O!==null){if(i[O]!==void 0)return i[O];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let We;Ce&&(We=e.get("EXT_texture_norm16"),We||ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=P;if(P===i.RED&&(se===i.FLOAT&&(fe=i.R32F),se===i.HALF_FLOAT&&(fe=i.R16F),se===i.UNSIGNED_BYTE&&(fe=i.R8),se===i.UNSIGNED_SHORT&&We&&(fe=We.R16_EXT),se===i.SHORT&&We&&(fe=We.R16_SNORM_EXT)),P===i.RED_INTEGER&&(se===i.UNSIGNED_BYTE&&(fe=i.R8UI),se===i.UNSIGNED_SHORT&&(fe=i.R16UI),se===i.UNSIGNED_INT&&(fe=i.R32UI),se===i.BYTE&&(fe=i.R8I),se===i.SHORT&&(fe=i.R16I),se===i.INT&&(fe=i.R32I)),P===i.RG&&(se===i.FLOAT&&(fe=i.RG32F),se===i.HALF_FLOAT&&(fe=i.RG16F),se===i.UNSIGNED_BYTE&&(fe=i.RG8),se===i.UNSIGNED_SHORT&&We&&(fe=We.RG16_EXT),se===i.SHORT&&We&&(fe=We.RG16_SNORM_EXT)),P===i.RG_INTEGER&&(se===i.UNSIGNED_BYTE&&(fe=i.RG8UI),se===i.UNSIGNED_SHORT&&(fe=i.RG16UI),se===i.UNSIGNED_INT&&(fe=i.RG32UI),se===i.BYTE&&(fe=i.RG8I),se===i.SHORT&&(fe=i.RG16I),se===i.INT&&(fe=i.RG32I)),P===i.RGB_INTEGER&&(se===i.UNSIGNED_BYTE&&(fe=i.RGB8UI),se===i.UNSIGNED_SHORT&&(fe=i.RGB16UI),se===i.UNSIGNED_INT&&(fe=i.RGB32UI),se===i.BYTE&&(fe=i.RGB8I),se===i.SHORT&&(fe=i.RGB16I),se===i.INT&&(fe=i.RGB32I)),P===i.RGBA_INTEGER&&(se===i.UNSIGNED_BYTE&&(fe=i.RGBA8UI),se===i.UNSIGNED_SHORT&&(fe=i.RGBA16UI),se===i.UNSIGNED_INT&&(fe=i.RGBA32UI),se===i.BYTE&&(fe=i.RGBA8I),se===i.SHORT&&(fe=i.RGBA16I),se===i.INT&&(fe=i.RGBA32I)),P===i.RGB&&(se===i.UNSIGNED_SHORT&&We&&(fe=We.RGB16_EXT),se===i.SHORT&&We&&(fe=We.RGB16_SNORM_EXT),se===i.UNSIGNED_INT_5_9_9_9_REV&&(fe=i.RGB9_E5),se===i.UNSIGNED_INT_10F_11F_11F_REV&&(fe=i.R11F_G11F_B10F)),P===i.RGBA){const _e=Be?So:Nt.getTransfer(ye);se===i.FLOAT&&(fe=i.RGBA32F),se===i.HALF_FLOAT&&(fe=i.RGBA16F),se===i.UNSIGNED_BYTE&&(fe=_e===Wt?i.SRGB8_ALPHA8:i.RGBA8),se===i.UNSIGNED_SHORT&&We&&(fe=We.RGBA16_EXT),se===i.SHORT&&We&&(fe=We.RGBA16_SNORM_EXT),se===i.UNSIGNED_SHORT_4_4_4_4&&(fe=i.RGBA4),se===i.UNSIGNED_SHORT_5_5_5_1&&(fe=i.RGB5_A1)}return(fe===i.R16F||fe===i.R32F||fe===i.RG16F||fe===i.RG32F||fe===i.RGBA16F||fe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function M(O,P){let se;return O?P===null||P===Ri||P===ds?se=i.DEPTH24_STENCIL8:P===ti?se=i.DEPTH32F_STENCIL8:P===ia&&(se=i.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Ri||P===ds?se=i.DEPTH_COMPONENT24:P===ti?se=i.DEPTH_COMPONENT32F:P===ia&&(se=i.DEPTH_COMPONENT16),se}function C(O,P){return F(O)===!0||O.isFramebufferTexture&&O.minFilter!==dn&&O.minFilter!==Mn?Math.log2(Math.max(P.width,P.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?P.mipmaps.length:1}function H(O){const P=new WeakRef(O);n.get(O).__ref=P,x.add(P),w.register(O,P,P)}function N(O){const P=n.get(O).__ref;P!==void 0&&(x.delete(P),w.unregister(P))}function q(O){ie(O.target)}function Y(O){B(O.target)}function ie(O){O.removeEventListener("dispose",q),N(O),oe(O),O.isVideoTexture&&f.delete(O),O.isHTMLTexture&&m.delete(O)}function B(O){O.removeEventListener("dispose",Y),N(O),Se(O)}function ne(){for(const O of x){const P=O.deref();P!==void 0&&(P.isRenderTarget===!0?B(P):ie(P))}x.clear(),m.clear()}function oe(O){const P=n.get(O);if(P.__webglInit===void 0)return;const se=O.source,Ce=v.get(se);if(Ce){const ye=Ce[P.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&re(O),Object.keys(Ce).length===0&&v.delete(se)}n.remove(O)}function re(O){const P=n.get(O);i.deleteTexture(P.__webglTexture);const se=O.source,Ce=v.get(se);delete Ce[P.__cacheKey],o.memory.textures--}function Se(O){const P=n.get(O);P.__depthDisposeCallback&&P.__depthDisposeCallback();const se=O.depthTexture;if(se&&se.renderTarget===O&&ie(se),O.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(P.__webglFramebuffer[ye]))for(let Be=0;Be<P.__webglFramebuffer[ye].length;Be++)i.deleteFramebuffer(P.__webglFramebuffer[ye][Be]);else i.deleteFramebuffer(P.__webglFramebuffer[ye]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[ye])}else{if(Array.isArray(P.__webglFramebuffer))for(let ye=0;ye<P.__webglFramebuffer.length;ye++)i.deleteFramebuffer(P.__webglFramebuffer[ye]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ye=0;ye<P.__webglColorRenderbuffer.length;ye++)P.__webglColorRenderbuffer[ye]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[ye]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const Ce=O.textures;for(let ye=0,Be=Ce.length;ye<Be;ye++){const We=n.get(Ce[ye]);We.__webglTexture&&(i.deleteTexture(We.__webglTexture),o.memory.textures--),n.remove(Ce[ye])}n.remove(O)}let ce=0;function de(){ce=0}function ve(){return ce}function Ye(O){ce=O}function rt(){const O=ce;return O>=r.maxTextures&&ft("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+r.maxTextures),ce+=1,O}function ee(O){const P=[];return P.push(O.wrapS),P.push(O.wrapT),P.push(O.wrapR||0),P.push(O.magFilter),P.push(O.minFilter),P.push(O.anisotropy),P.push(O.internalFormat),P.push(O.format),P.push(O.type),P.push(O.generateMipmaps),P.push(O.mipmapsAutoUpdate),P.push(O.premultiplyAlpha),P.push(O.flipY),P.push(O.unpackAlignment),P.push(O.colorSpace),P.join()}function xe(O,P){const se=n.get(O);if(O.isVideoTexture&&jt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&se.__version!==O.version){const Ce=O.image;if(Ce===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if(Ce.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{Ke(se,O,P);return}}else O.isExternalTexture&&(se.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,se.__webglTexture,i.TEXTURE0+P)}function ze(O,P){const se=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&se.__version!==O.version){Ke(se,O,P);return}else O.isExternalTexture&&(se.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,se.__webglTexture,i.TEXTURE0+P)}function et(O,P){const se=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&se.__version!==O.version){Ke(se,O,P);return}t.bindTexture(i.TEXTURE_3D,se.__webglTexture,i.TEXTURE0+P)}function le(O,P){const se=n.get(O);if(O.version>0&&se.__version!==O.version){$e(se,O,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture,i.TEXTURE0+P)}const Le={[hs]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[yo]:i.MIRRORED_REPEAT},Ft={[dn]:i.NEAREST,[gf]:i.NEAREST_MIPMAP_NEAREST,[js]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[lo]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},lt={[oy]:i.NEVER,[Af]:i.ALWAYS,[ly]:i.LESS,[wf]:i.LEQUAL,[cy]:i.EQUAL,[Tf]:i.GEQUAL,[uy]:i.GREATER,[hy]:i.NOTEQUAL};function nt(O,P){if(P.type===ti&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===Mn||P.magFilter===lo||P.magFilter===js||P.magFilter===wi||P.minFilter===Mn||P.minFilter===lo||P.minFilter===js||P.minFilter===wi)&&ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,Le[P.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,Le[P.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,Le[P.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,Ft[P.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,Ft[P.minFilter]),P.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,lt[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===dn||P.minFilter!==js&&P.minFilter!==wi||P.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){const se=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,r.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function pe(O,P){let se=!1;O.__webglInit===void 0&&(O.__webglInit=!0,P.addEventListener("dispose",q),H(P));const Ce=P.source;let ye=v.get(Ce);ye===void 0&&(ye={},v.set(Ce,ye));const Be=ee(P);if(Be!==O.__cacheKey){ye[Be]===void 0&&(ye[Be]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,se=!0),ye[Be].usedTimes++;const We=ye[O.__cacheKey];We!==void 0&&(ye[O.__cacheKey].usedTimes--,We.usedTimes===0&&re(P)),O.__cacheKey=Be,O.__webglTexture=ye[Be].texture}return se}function me(O,P,se){return Math.floor(Math.floor(O/se)/P)}function Me(O,P,se,Ce){const Be=O.updateRanges;if(Be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,se,Ce,P.data);else{Be.sort((W,X)=>W.start-X.start);let We=0;for(let W=1;W<Be.length;W++){const X=Be[We],G=Be[W],Ie=X.start+X.count,Ne=me(G.start,P.width,4),Fe=me(X.start,P.width,4);G.start<=Ie+1&&Ne===Fe&&me(G.start+G.count-1,P.width,4)===Ne?X.count=Math.max(X.count,G.start+G.count-X.start):(++We,Be[We]=G)}Be.length=We+1;const fe=t.getParameter(i.UNPACK_ROW_LENGTH),_e=t.getParameter(i.UNPACK_SKIP_PIXELS),ke=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let W=0,X=Be.length;W<X;W++){const G=Be[W],Ie=Math.floor(G.start/4),Ne=Math.ceil(G.count/4),Fe=Ie%P.width,tt=Math.floor(Ie/P.width),gt=Ne,Te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,tt),t.texSubImage2D(i.TEXTURE_2D,0,Fe,tt,gt,Te,se,Ce,P.data)}O.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,fe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke)}}function Ke(O,P,se){let Ce=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(Ce=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(Ce=i.TEXTURE_3D);const ye=pe(O,P),Be=P.source;t.bindTexture(Ce,O.__webglTexture,i.TEXTURE0+se);const We=n.get(Be);if(Be.version!==We.__version||ye===!0){if(t.activeTexture(i.TEXTURE0+se),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){const Te=Nt.getPrimaries(Nt.workingColorSpace),qe=P.colorSpace===or?null:Nt.getPrimaries(P.colorSpace),St=P.colorSpace===or||Te===qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St)}t.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment);let _e=I(P.image,!1,r.maxTextureSize);_e=ct(P,_e);const ke=s.convert(P.format,P.colorSpace),W=s.convert(P.type);let X=A(P.internalFormat,ke,W,P.normalized,P.colorSpace,P.isVideoTexture);nt(Ce,P);let G;const Ie=P.mipmaps,Ne=P.isVideoTexture!==!0,Fe=We.__version===void 0||ye===!0,tt=Be.dataReady,gt=C(P,_e);if(P.isDepthTexture)X=M(P.format===lr,P.type),Fe&&(Ne?t.texStorage2D(i.TEXTURE_2D,1,X,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,X,_e.width,_e.height,0,ke,W,null));else if(P.isDataTexture)if(Ie.length>0){Ne&&Fe&&t.texStorage2D(i.TEXTURE_2D,gt,X,Ie[0].width,Ie[0].height);for(let Te=0,qe=Ie.length;Te<qe;Te++)G=Ie[Te],Ne?tt&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,G.width,G.height,ke,W,G.data):t.texImage2D(i.TEXTURE_2D,Te,X,G.width,G.height,0,ke,W,G.data);P.generateMipmaps=!1}else Ne?(Fe&&t.texStorage2D(i.TEXTURE_2D,gt,X,_e.width,_e.height),tt&&Me(P,_e,ke,W)):t.texImage2D(i.TEXTURE_2D,0,X,_e.width,_e.height,0,ke,W,_e.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Ne&&Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,gt,X,Ie[0].width,Ie[0].height,_e.depth);for(let Te=0,qe=Ie.length;Te<qe;Te++)if(G=Ie[Te],P.format!==ci)if(ke!==null)if(Ne){if(tt)if(P.layerUpdates.size>0){const St=dd(G.width,G.height,P.format,P.type);for(const je of P.layerUpdates){const Tt=G.data.subarray(je*St/G.data.BYTES_PER_ELEMENT,(je+1)*St/G.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,je,G.width,G.height,1,ke,Tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,G.width,G.height,_e.depth,ke,G.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Te,X,G.width,G.height,_e.depth,0,G.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?tt&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,G.width,G.height,_e.depth,ke,W,G.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Te,X,G.width,G.height,_e.depth,0,ke,W,G.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{Ne&&Fe&&t.texStorage2D(i.TEXTURE_2D,gt,X,Ie[0].width,Ie[0].height);for(let Te=0,qe=Ie.length;Te<qe;Te++)G=Ie[Te],P.format!==ci?ke!==null?Ne?tt&&t.compressedTexSubImage2D(i.TEXTURE_2D,Te,0,0,G.width,G.height,ke,G.data):t.compressedTexImage2D(i.TEXTURE_2D,Te,X,G.width,G.height,0,G.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?tt&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,G.width,G.height,ke,W,G.data):t.texImage2D(i.TEXTURE_2D,Te,X,G.width,G.height,0,ke,W,G.data)}else if(P.isDataArrayTexture)if(Ne){if(Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,gt,X,_e.width,_e.height,_e.depth),tt)if(P.layerUpdates.size>0){const Te=dd(_e.width,_e.height,P.format,P.type);for(const qe of P.layerUpdates){const St=_e.data.subarray(qe*Te/_e.data.BYTES_PER_ELEMENT,(qe+1)*Te/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qe,_e.width,_e.height,1,ke,W,St)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,ke,W,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,X,_e.width,_e.height,_e.depth,0,ke,W,_e.data);else if(P.isData3DTexture)Ne?(Fe&&t.texStorage3D(i.TEXTURE_3D,gt,X,_e.width,_e.height,_e.depth),tt&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,ke,W,_e.data)):t.texImage3D(i.TEXTURE_3D,0,X,_e.width,_e.height,_e.depth,0,ke,W,_e.data);else if(P.isFramebufferTexture){if(Fe)if(Ne)t.texStorage2D(i.TEXTURE_2D,gt,X,_e.width,_e.height);else{let Te=_e.width,qe=_e.height;for(let St=0;St<gt;St++)t.texImage2D(i.TEXTURE_2D,St,X,Te,qe,0,ke,W,null),Te>>=1,qe>>=1}}else if(P.isHTMLTexture){if("texElementImage2D"in i){const Te=i.canvas;if(Te.hasAttribute("layoutsubtree")||Te.setAttribute("layoutsubtree","true"),_e.parentNode!==Te){Te.appendChild(_e),m.add(P),Te.onpaint=qe=>{const St=qe.changedElements;for(const je of m)St.includes(je.image)&&(je.needsUpdate=!0)},Te.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,_e);else{const St=i.RGBA,je=i.RGBA,Tt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,St,je,Tt,_e)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(Ne&&Fe){const Te=_t(Ie[0]);t.texStorage2D(i.TEXTURE_2D,gt,X,Te.width,Te.height)}for(let Te=0,qe=Ie.length;Te<qe;Te++)G=Ie[Te],Ne?tt&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,ke,W,G):t.texImage2D(i.TEXTURE_2D,Te,X,ke,W,G);P.generateMipmaps=!1}else if(Ne){if(Fe){const Te=_t(_e);t.texStorage2D(i.TEXTURE_2D,gt,X,Te.width,Te.height)}tt&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ke,W,_e)}else t.texImage2D(i.TEXTURE_2D,0,X,ke,W,_e);F(P)&&P.mipmapsAutoUpdate===!0&&D(Ce),We.__version=Be.version,P.onUpdate&&P.onUpdate(P)}O.__version=P.version}function $e(O,P,se){if(P.image.length!==6)return;const Ce=pe(O,P),ye=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+se);const Be=n.get(ye);if(ye.version!==Be.__version||Ce===!0){t.activeTexture(i.TEXTURE0+se);const We=Nt.getPrimaries(Nt.workingColorSpace),fe=P.colorSpace===or?null:Nt.getPrimaries(P.colorSpace),_e=P.colorSpace===or||We===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const ke=P.isCompressedTexture||P.image[0].isCompressedTexture,W=P.image[0]&&P.image[0].isDataTexture,X=[];for(let je=0;je<6;je++)!ke&&!W?X[je]=I(P.image[je],!0,r.maxCubemapSize):X[je]=W?P.image[je].image:P.image[je],X[je]=ct(P,X[je]);const G=X[0],Ie=s.convert(P.format,P.colorSpace),Ne=s.convert(P.type);let Fe=A(P.internalFormat,Ie,Ne,P.normalized,P.colorSpace);const tt=P.isVideoTexture!==!0,gt=Be.__version===void 0||Ce===!0,Te=ye.dataReady;let qe=C(P,G);nt(i.TEXTURE_CUBE_MAP,P);let St;if(P.isDepthTexture){if(Fe=M(P.format===lr,P.type),gt)if(tt)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Fe,G.width,G.height);else for(let je=0;je<6;je++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,0,Fe,G.width,G.height,0,Ie,Ne,null)}else if(ke){tt&&gt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,Fe,G.width,G.height);for(let je=0;je<6;je++){St=X[je].mipmaps;for(let Tt=0;Tt<St.length;Tt++){const Gt=St[Tt];P.format!==ci?Ie!==null?tt?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,Tt,0,0,Gt.width,Gt.height,Ie,Gt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,Tt,Fe,Gt.width,Gt.height,0,Gt.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,Tt,0,0,Gt.width,Gt.height,Ie,Ne,Gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,Tt,Fe,Gt.width,Gt.height,0,Ie,Ne,Gt.data)}}}else{if(St=P.mipmaps,tt&&gt){St.length>0&&qe++;const je=_t(X[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,Fe,je.width,je.height)}for(let je=0;je<6;je++)if(W){tt?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,0,0,0,X[je].width,X[je].height,Ie,Ne,X[je].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,0,Fe,X[je].width,X[je].height,0,Ie,Ne,X[je].data);for(let Tt=0;Tt<St.length;Tt++){const Cn=St[Tt].image[je].image;tt?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,Tt+1,0,0,Cn.width,Cn.height,Ie,Ne,Cn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,Tt+1,Fe,Cn.width,Cn.height,0,Ie,Ne,Cn.data)}}else{tt?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,0,0,0,Ie,Ne,X[je]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,0,Fe,Ie,Ne,X[je]);for(let Tt=0;Tt<St.length;Tt++){const Gt=St[Tt];tt?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,Tt+1,0,0,Ie,Ne,Gt.image[je]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,Tt+1,Fe,Ie,Ne,Gt.image[je])}}}F(P)&&P.mipmapsAutoUpdate===!0&&D(i.TEXTURE_CUBE_MAP),Be.__version=ye.version,P.onUpdate&&P.onUpdate(P)}O.__version=P.version}function Re(O,P,se,Ce,ye,Be){const We=s.convert(se.format,se.colorSpace),fe=s.convert(se.type),_e=A(se.internalFormat,We,fe,se.normalized,se.colorSpace),ke=n.get(P),W=n.get(se);if(W.__renderTarget=P,!ke.__hasExternalTextures){const X=Math.max(1,P.width>>Be),G=Math.max(1,P.height>>Be);ye===i.TEXTURE_3D||ye===i.TEXTURE_2D_ARRAY?t.texImage3D(ye,Be,_e,X,G,P.depth,0,We,fe,null):t.texImage2D(ye,Be,_e,X,G,0,We,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),He(P)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,ye,W.__webglTexture,0,yt(P)):(ye===i.TEXTURE_2D||ye>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ce,ye,W.__webglTexture,Be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(O,P,se){if(i.bindRenderbuffer(i.RENDERBUFFER,O),P.depthBuffer){const Ce=P.depthTexture,ye=Ce&&Ce.isDepthTexture?Ce.type:null,Be=M(P.stencilBuffer,ye),We=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;He(P)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(P),Be,P.width,P.height):se?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(P),Be,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Be,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,We,i.RENDERBUFFER,O)}else{const Ce=P.textures;for(let ye=0;ye<Ce.length;ye++){const Be=Ce[ye],We=s.convert(Be.format,Be.colorSpace),fe=s.convert(Be.type),_e=A(Be.internalFormat,We,fe,Be.normalized,Be.colorSpace);He(P)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(P),_e,P.width,P.height):se?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(P),_e,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,_e,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(O,P,se){const Ce=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ye=n.get(P.depthTexture);ye.__renderTarget=P;const Be=Ce?P.depthTexture.image[0]:P.depthTexture.image;(!ye.__webglTexture||Be.width!==P.width||Be.height!==P.height)&&(Be.width=P.width,Be.height=P.height,P.depthTexture.needsUpdate=!0),Ce?le(P.depthTexture,0):xe(P.depthTexture,0);const We=ye.__webglTexture,fe=yt(P),_e=Ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+se:i.TEXTURE_2D,ke=P.depthTexture.format===lr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(P.depthTexture.format===hr)He(P)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ke,_e,We,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,ke,_e,We,0);else if(P.depthTexture.format===lr)He(P)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ke,_e,We,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,ke,_e,We,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(O){const P=n.get(O),se=O.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==O.depthTexture){const Ce=O.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),Ce){const ye=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,Ce.removeEventListener("dispose",ye)};Ce.addEventListener("dispose",ye),P.__depthDisposeCallback=ye}P.__boundDepthTexture=Ce}if(O.depthTexture&&!P.__autoAllocateDepthBuffer)if(se)for(let Ce=0;Ce<6;Ce++)ut(P.__webglFramebuffer[Ce],O,Ce);else O.texture.mipmaps.length>0?ut(P.__webglFramebuffer[0],O,0):ut(P.__webglFramebuffer,O,0);else if(se){P.__webglDepthbuffer=[];for(let Ce=0;Ce<6;Ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[Ce]),P.__webglDepthbuffer[Ce]===void 0)P.__webglDepthbuffer[Ce]=i.createRenderbuffer(),Ee(P.__webglDepthbuffer[Ce],O,!1);else{const ye=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=P.__webglDepthbuffer[Ce];i.bindRenderbuffer(i.RENDERBUFFER,Be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,Be)}}else if(O.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),Ee(P.__webglDepthbuffer,O,!1);else{const ye=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,Be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(O,P,se){const Ce=n.get(O);P!==void 0&&Re(Ce.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),se!==void 0&&xt(O)}function pt(O){const P=O.texture,se=n.get(O),Ce=n.get(P);O.addEventListener("dispose",Y),H(O);const ye=O.textures,Be=O.isWebGLCubeRenderTarget===!0,We=ye.length>1;if(We||(Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture()),Ce.__version=P.version,o.memory.textures++),Be){se.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(P.mipmaps.length>0){se.__webglFramebuffer[fe]=[];for(let _e=0;_e<P.mipmaps.length;_e++)se.__webglFramebuffer[fe][_e]=i.createFramebuffer()}else se.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(P.mipmaps.length>0){se.__webglFramebuffer=[];for(let fe=0;fe<P.mipmaps.length;fe++)se.__webglFramebuffer[fe]=i.createFramebuffer()}else se.__webglFramebuffer=i.createFramebuffer();if(We)for(let fe=0,_e=ye.length;fe<_e;fe++){const ke=n.get(ye[fe]);ke.__webglTexture===void 0&&(ke.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&He(O)===!1){se.__webglMultisampledFramebuffer=i.createFramebuffer(),se.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let fe=0;fe<ye.length;fe++){const _e=ye[fe];se.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,se.__webglColorRenderbuffer[fe]);const ke=s.convert(_e.format,_e.colorSpace),W=s.convert(_e.type),X=A(_e.internalFormat,ke,W,_e.normalized,_e.colorSpace,O.isXRRenderTarget===!0),G=yt(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,G,X,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,se.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(se.__webglDepthRenderbuffer=i.createRenderbuffer(),Ee(se.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Be){t.bindTexture(i.TEXTURE_CUBE_MAP,Ce.__webglTexture),nt(i.TEXTURE_CUBE_MAP,P);for(let fe=0;fe<6;fe++)if(P.mipmaps.length>0)for(let _e=0;_e<P.mipmaps.length;_e++)Re(se.__webglFramebuffer[fe][_e],O,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,_e);else Re(se.__webglFramebuffer[fe],O,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);F(P)?D(i.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if(We){for(let fe=0,_e=ye.length;fe<_e;fe++){const ke=ye[fe],W=n.get(ke);let X=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(X=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,W.__webglTexture),nt(X,ke),Re(se.__webglFramebuffer,O,ke,i.COLOR_ATTACHMENT0+fe,X,0),F(ke)&&D(X)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(fe=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,Ce.__webglTexture),nt(fe,P),P.mipmaps.length>0)for(let _e=0;_e<P.mipmaps.length;_e++)Re(se.__webglFramebuffer[_e],O,P,i.COLOR_ATTACHMENT0,fe,_e);else Re(se.__webglFramebuffer,O,P,i.COLOR_ATTACHMENT0,fe,0);F(P)?D(fe):P.mipmaps.length>0&&i.texParameteri(fe,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}O.depthBuffer&&xt(O)}function V(O){const P=O.textures;for(let se=0,Ce=P.length;se<Ce;se++){const ye=P[se];if(F(ye)&&ye.mipmapsAutoUpdate===!0){const Be=U(O),We=n.get(ye).__webglTexture;t.bindTexture(Be,We),D(Be),t.unbindTexture()}}}const at=[];function Je(O){if(O.samples>0){if(He(O)===!1){const P=O.textures,se=O.width,Ce=O.height;let ye=i.COLOR_BUFFER_BIT;const Be=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,We=n.get(O),fe=P.length>1;if(fe)for(let ke=0;ke<P.length;ke++)t.bindFramebuffer(i.FRAMEBUFFER,We.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,We.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,We.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,We.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let ke=0;ke<P.length;ke++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ye|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ye|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,We.__webglColorRenderbuffer[ke]);const W=n.get(P[ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,W,0)}i.blitFramebuffer(0,0,se,Ce,0,0,se,Ce,ye,i.NEAREST),h===!0&&(at.length=0,at.push(i.COLOR_ATTACHMENT0+ke),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&at.push(Be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let ke=0;ke<P.length;ke++){t.bindFramebuffer(i.FRAMEBUFFER,We.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,We.__webglColorRenderbuffer[ke]);const W=n.get(P[ke]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,We.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,W,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,We.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&h){const P=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function yt(O){return Math.min(r.maxSamples,O.samples)}function He(O){const P=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function jt(O){const P=o.render.frame;f.get(O)!==P&&(f.set(O,P),O.update())}function ct(O,P){const se=O.colorSpace,Ce=O.format,ye=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||se!==$n&&se!==or&&(Nt.getTransfer(se)===Wt?(Ce!==ci||ye!==qn)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Mt("WebGLTextures: Unsupported texture color space:",se)),P}function _t(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(d.width=O.naturalWidth||O.width,d.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(d.width=O.displayWidth,d.height=O.displayHeight):(d.width=O.width,d.height=O.height),d}this.allocateTextureUnit=rt,this.resetTextureUnits=de,this.getTextureUnits=ve,this.setTextureUnits=Ye,this.setTexture2D=xe,this.setTexture2DArray=ze,this.setTexture3D=et,this.setTextureCube=le,this.rebindTextures=ot,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=He,this.dispose=ne}function N2(i,e){function t(n,r=or){let s;const o=Nt.getTransfer(r);if(n===qn)return i.UNSIGNED_BYTE;if(n===Xc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vf)return i.BYTE;if(n===yf)return i.SHORT;if(n===ia)return i.UNSIGNED_SHORT;if(n===Wc)return i.INT;if(n===Ri)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===Ci)return i.HALF_FLOAT;if(n===Sf)return i.ALPHA;if(n===Mf)return i.RGB;if(n===ci)return i.RGBA;if(n===hr)return i.DEPTH_COMPONENT;if(n===lr)return i.DEPTH_STENCIL;if(n===qc)return i.RED;if(n===Yc)return i.RED_INTEGER;if(n===Ur)return i.RG;if(n===Kc)return i.RG_INTEGER;if(n===$c)return i.RGBA_INTEGER;if(n===co||n===uo||n===ho||n===fo)if(o===Wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===co)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===co)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ho)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$l||n===Zl||n===Jl||n===Ql)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===$l)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ql)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===tc||n===nc||n===ic||n===rc||n===bo||n===sc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ec||n===tc)return o===Wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===nc)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===ic)return s.COMPRESSED_R11_EAC;if(n===rc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===bo)return s.COMPRESSED_RG11_EAC;if(n===sc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ac||n===oc||n===lc||n===cc||n===uc||n===hc||n===dc||n===fc||n===pc||n===mc||n===_c||n===gc||n===vc||n===yc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ac)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oc)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lc)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cc)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uc)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hc)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dc)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fc)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pc)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mc)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_c)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gc)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vc)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yc)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bc||n===xc||n===Sc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===bc)return o===Wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mc||n===Ec||n===xo||n===wc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Mc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ec)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const F2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class O2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Hf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Or({vertexShader:F2,fragmentShader:U2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Zn(new vs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class k2 extends pr{constructor(e,t){super();const n=this;let r=null,s=1,o=null,c="local-floor",h=1,d=null,f=null,m=null,_=null,v=null,x=null;const w=typeof XRWebGLBinding<"u",g=new O2,b={},I=t.getContextAttributes();let F=null,D=null;const U=[],A=[],M=new bt;let C=null,H=null;const N=new Dn;N.viewport=new Kt;const q=new Dn;q.viewport=new Kt;const Y=[N,q],ie=new zb;let B=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let xe=U[ee];return xe===void 0&&(xe=new cl,U[ee]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(ee){let xe=U[ee];return xe===void 0&&(xe=new cl,U[ee]=xe),xe.getGripSpace()},this.getHand=function(ee){let xe=U[ee];return xe===void 0&&(xe=new cl,U[ee]=xe),xe.getHandSpace()};function oe(ee){const xe=A.indexOf(ee.inputSource);if(xe===-1)return;const ze=U[xe];ze!==void 0&&(ze.update(ee.inputSource,ee.frame,d||o),ze.dispatchEvent({type:ee.type,data:ee.inputSource}))}function re(){r.removeEventListener("select",oe),r.removeEventListener("selectstart",oe),r.removeEventListener("selectend",oe),r.removeEventListener("squeeze",oe),r.removeEventListener("squeezestart",oe),r.removeEventListener("squeezeend",oe),r.removeEventListener("end",re),r.removeEventListener("inputsourceschange",Se);for(let ee=0;ee<U.length;ee++){const xe=A[ee];xe!==null&&(A[ee]=null,U[ee].disconnect(xe))}B=null,ne=null,g.reset();for(const ee in b)delete b[ee];if(e.setRenderTarget(F),v=null,_=null,m=null,r=null,D=null,rt.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(M.width,M.height,!1),H!==null){const ee=H.camera;ee.fov=H.fov,ee.zoom=H.zoom,ee.updateProjectionMatrix(),H=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,n.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){c=ee,n.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(ee){d=ee},this.getBaseLayer=function(){return _!==null?_:v},this.getBinding=function(){return m===null&&w&&(m=new XRWebGLBinding(r,t)),m},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(F=e.getRenderTarget(),r.addEventListener("select",oe),r.addEventListener("selectstart",oe),r.addEventListener("selectend",oe),r.addEventListener("squeeze",oe),r.addEventListener("squeezestart",oe),r.addEventListener("squeezeend",oe),r.addEventListener("end",re),r.addEventListener("inputsourceschange",Se),I.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(M),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let ze=null,et=null,le=null;I.depth&&(le=I.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ze=I.stencil?lr:hr,et=I.stencil?ds:Ri);const Le={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:s};m=this.getBinding(),_=m.createProjectionLayer(Le),r.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),D=new di(_.textureWidth,_.textureHeight,{format:ci,type:qn,depthTexture:new ps(_.textureWidth,_.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,ze),stencilBuffer:I.stencil,colorSpace:e.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const ze={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:s};v=new XRWebGLLayer(r,t,ze),r.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),D=new di(v.framebufferWidth,v.framebufferHeight,{format:ci,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(h),d=null,o=await r.requestReferenceSpace(c),rt.setContext(r),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Se(ee){for(let xe=0;xe<ee.removed.length;xe++){const ze=ee.removed[xe],et=A.indexOf(ze);et>=0&&(A[et]=null,U[et].disconnect(ze))}for(let xe=0;xe<ee.added.length;xe++){const ze=ee.added[xe];let et=A.indexOf(ze);if(et===-1){for(let Le=0;Le<U.length;Le++)if(Le>=A.length){A.push(ze),et=Le;break}else if(A[Le]===null){A[Le]=ze,et=Le;break}if(et===-1)break}const le=U[et];le&&le.connect(ze)}}function ce(ee,xe){xe===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(xe.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let xe=ee.near,ze=ee.far;g.texture!==null&&(g.depthNear>0&&(xe=g.depthNear),g.depthFar>0&&(ze=g.depthFar)),ie.near=q.near=N.near=xe,ie.far=q.far=N.far=ze,(B!==ie.near||ne!==ie.far)&&(r.updateRenderState({depthNear:ie.near,depthFar:ie.far}),B=ie.near,ne=ie.far),ie.layers.mask=ee.layers.mask|6,N.layers.mask=ie.layers.mask&-5,q.layers.mask=ie.layers.mask&-3;const et=ee.parent,le=ie.cameras;ce(ie,et);for(let Le=0;Le<le.length;Le++)ce(le[Le],et);ie.projectionMatrix.copy(N.projectionMatrix),ie.projectionMatrixInverse.copy(N.projectionMatrixInverse),H===null&&ee.isPerspectiveCamera&&(H={camera:ee,fov:ee.fov,zoom:ee.zoom}),de(ee,ie,et)};function de(ee,xe,ze){ze===null?ee.matrix.copy(xe.matrixWorld):(ee.matrix.copy(ze.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(xe.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(xe.projectionMatrix),ee.projectionMatrixInverse.copy(xe.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=fs*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return ie},this.getFoveation=function(){if(!(_===null&&v===null))return h},this.setFoveation=function(ee){h=ee,_!==null&&(_.fixedFoveation=ee),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=ee)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(ie)},this.getCameraTexture=function(ee){return b[ee]};let ve=null;function Ye(ee,xe){if(f=xe.getViewerPose(d||o),x=xe,f!==null){const ze=f.views;v!==null&&(e.setRenderTargetFramebuffer(D,v.framebuffer),e.setRenderTarget(D));let et=!1;ze.length!==ie.cameras.length&&(ie.cameras.length=0,et=!0);for(let lt=0;lt<ze.length;lt++){const nt=ze[lt];let pe=null;if(v!==null)pe=v.getViewport(nt);else{const Me=m.getViewSubImage(_,nt);pe=Me.viewport,lt===0&&(e.setRenderTargetTextures(D,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(D))}let me=Y[lt];me===void 0&&(me=new Dn,me.layers.enable(lt),me.viewport=new Kt,Y[lt]=me),me.matrix.fromArray(nt.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(nt.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(pe.x,pe.y,pe.width,pe.height),lt===0&&(ie.matrix.copy(me.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale)),et===!0&&ie.cameras.push(me)}const le=r.enabledFeatures;if(le&&le.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&w){m=n.getBinding();const lt=m.getDepthInformation(ze[0]);lt&&lt.isValid&&lt.texture&&g.init(lt,r.renderState)}if(le&&le.includes("camera-access")&&w){e.state.unbindTexture(),m=n.getBinding();for(let lt=0;lt<ze.length;lt++){const nt=ze[lt].camera;if(nt){let pe=b[nt];pe||(pe=new Hf,b[nt]=pe);const me=m.getCameraImage(nt);pe.sourceTexture=me}}}}for(let ze=0;ze<U.length;ze++){const et=A[ze],le=U[ze];et!==null&&le!==void 0&&le.update(et,xe,d||o)}ve&&ve(ee,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),x=null}const rt=new qf;rt.setAnimationLoop(Ye),this.setAnimationLoop=function(ee){ve=ee},this.dispose=function(){}}}const B2=new Et,i0=new wt;i0.set(-1,0,0,0,1,0,0,0,1);function z2(i,e){function t(g,b){g.matrixAutoUpdate===!0&&g.updateMatrix(),b.value.copy(g.matrix)}function n(g,b){b.color.getRGB(g.fogColor.value,Gf(i)),b.isFog?(g.fogNear.value=b.near,g.fogFar.value=b.far):b.isFogExp2&&(g.fogDensity.value=b.density)}function r(g,b,I,F,D){b.isNodeMaterial?b.uniformsNeedUpdate=!1:b.isMeshBasicMaterial?s(g,b):b.isMeshLambertMaterial?(s(g,b),b.envMap&&(g.envMapIntensity.value=b.envMapIntensity)):b.isMeshToonMaterial?(s(g,b),m(g,b)):b.isMeshPhongMaterial?(s(g,b),f(g,b),b.envMap&&(g.envMapIntensity.value=b.envMapIntensity)):b.isMeshStandardMaterial?(s(g,b),_(g,b),b.isMeshPhysicalMaterial&&v(g,b,D)):b.isMeshMatcapMaterial?(s(g,b),x(g,b)):b.isMeshDepthMaterial?s(g,b):b.isMeshDistanceMaterial?(s(g,b),w(g,b)):b.isMeshNormalMaterial?s(g,b):b.isLineBasicMaterial?(o(g,b),b.isLineDashedMaterial&&c(g,b)):b.isPointsMaterial?h(g,b,I,F):b.isSpriteMaterial?d(g,b):b.isShadowMaterial?(g.color.value.copy(b.color),g.opacity.value=b.opacity):b.isShaderMaterial&&(b.uniformsNeedUpdate=!1)}function s(g,b){g.opacity.value=b.opacity,b.color&&g.diffuse.value.copy(b.color),b.emissive&&g.emissive.value.copy(b.emissive).multiplyScalar(b.emissiveIntensity),b.map&&(g.map.value=b.map,t(b.map,g.mapTransform)),b.alphaMap&&(g.alphaMap.value=b.alphaMap,t(b.alphaMap,g.alphaMapTransform)),b.bumpMap&&(g.bumpMap.value=b.bumpMap,t(b.bumpMap,g.bumpMapTransform),g.bumpScale.value=b.bumpScale,b.side===Wn&&(g.bumpScale.value*=-1)),b.normalMap&&(g.normalMap.value=b.normalMap,t(b.normalMap,g.normalMapTransform),g.normalScale.value.copy(b.normalScale),b.side===Wn&&g.normalScale.value.negate()),b.displacementMap&&(g.displacementMap.value=b.displacementMap,t(b.displacementMap,g.displacementMapTransform),g.displacementScale.value=b.displacementScale,g.displacementBias.value=b.displacementBias),b.emissiveMap&&(g.emissiveMap.value=b.emissiveMap,t(b.emissiveMap,g.emissiveMapTransform)),b.specularMap&&(g.specularMap.value=b.specularMap,t(b.specularMap,g.specularMapTransform)),b.alphaTest>0&&(g.alphaTest.value=b.alphaTest);const I=e.get(b),F=I.envMap,D=I.envMapRotation;F&&(g.envMap.value=F,g.envMapRotation.value.setFromMatrix4(B2.makeRotationFromEuler(D)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(i0),g.reflectivity.value=b.reflectivity,g.ior.value=b.ior,g.refractionRatio.value=b.refractionRatio),b.lightMap&&(g.lightMap.value=b.lightMap,g.lightMapIntensity.value=b.lightMapIntensity,t(b.lightMap,g.lightMapTransform)),b.aoMap&&(g.aoMap.value=b.aoMap,g.aoMapIntensity.value=b.aoMapIntensity,t(b.aoMap,g.aoMapTransform))}function o(g,b){g.diffuse.value.copy(b.color),g.opacity.value=b.opacity,b.map&&(g.map.value=b.map,t(b.map,g.mapTransform))}function c(g,b){g.dashSize.value=b.dashSize,g.totalSize.value=b.dashSize+b.gapSize,g.scale.value=b.scale}function h(g,b,I,F){g.diffuse.value.copy(b.color),g.opacity.value=b.opacity,g.size.value=b.size*I,g.scale.value=F*.5,b.map&&(g.map.value=b.map,t(b.map,g.uvTransform)),b.alphaMap&&(g.alphaMap.value=b.alphaMap,t(b.alphaMap,g.alphaMapTransform)),b.alphaTest>0&&(g.alphaTest.value=b.alphaTest)}function d(g,b){g.diffuse.value.copy(b.color),g.opacity.value=b.opacity,g.rotation.value=b.rotation,b.map&&(g.map.value=b.map,t(b.map,g.mapTransform)),b.alphaMap&&(g.alphaMap.value=b.alphaMap,t(b.alphaMap,g.alphaMapTransform)),b.alphaTest>0&&(g.alphaTest.value=b.alphaTest)}function f(g,b){g.specular.value.copy(b.specular),g.shininess.value=Math.max(b.shininess,1e-4)}function m(g,b){b.gradientMap&&(g.gradientMap.value=b.gradientMap)}function _(g,b){g.metalness.value=b.metalness,b.metalnessMap&&(g.metalnessMap.value=b.metalnessMap,t(b.metalnessMap,g.metalnessMapTransform)),g.roughness.value=b.roughness,b.roughnessMap&&(g.roughnessMap.value=b.roughnessMap,t(b.roughnessMap,g.roughnessMapTransform)),b.envMap&&(g.envMapIntensity.value=b.envMapIntensity)}function v(g,b,I){g.ior.value=b.ior,b.diffuseRoughness>0&&(g.diffuseRoughness.value=b.diffuseRoughness,b.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=b.diffuseRoughnessMap,t(b.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),b.sheen>0&&(g.sheenColor.value.copy(b.sheenColor).multiplyScalar(b.sheen),g.sheenRoughness.value=b.sheenRoughness,b.sheenColorMap&&(g.sheenColorMap.value=b.sheenColorMap,t(b.sheenColorMap,g.sheenColorMapTransform)),b.sheenRoughnessMap&&(g.sheenRoughnessMap.value=b.sheenRoughnessMap,t(b.sheenRoughnessMap,g.sheenRoughnessMapTransform))),b.clearcoat>0&&(g.clearcoat.value=b.clearcoat,g.clearcoatRoughness.value=b.clearcoatRoughness,b.clearcoatMap&&(g.clearcoatMap.value=b.clearcoatMap,t(b.clearcoatMap,g.clearcoatMapTransform)),b.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=b.clearcoatRoughnessMap,t(b.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),b.clearcoatNormalMap&&(g.clearcoatNormalMap.value=b.clearcoatNormalMap,t(b.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(b.clearcoatNormalScale),b.side===Wn&&g.clearcoatNormalScale.value.negate())),b.dispersion>0&&(g.dispersion.value=b.dispersion),b.retroreflectivity>0&&(g.retroreflectivity.value=b.retroreflectivity),b.iridescence>0&&(g.iridescence.value=b.iridescence,g.iridescenceIOR.value=b.iridescenceIOR,g.iridescenceThicknessMinimum.value=b.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=b.iridescenceThicknessMaximum,b.iridescenceMap&&(g.iridescenceMap.value=b.iridescenceMap,t(b.iridescenceMap,g.iridescenceMapTransform)),b.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=b.iridescenceThicknessMap,t(b.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),b.transmission>0&&(g.transmission.value=b.transmission,g.transmissionSamplerMap.value=I.texture,g.transmissionSamplerSize.value.set(I.width,I.height),b.transmissionMap&&(g.transmissionMap.value=b.transmissionMap,t(b.transmissionMap,g.transmissionMapTransform)),g.thickness.value=b.thickness,b.thicknessMap&&(g.thicknessMap.value=b.thicknessMap,t(b.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=b.attenuationDistance,g.attenuationColor.value.copy(b.attenuationColor)),b.anisotropy>0&&(g.anisotropyVector.value.set(b.anisotropy*Math.cos(b.anisotropyRotation),b.anisotropy*Math.sin(b.anisotropyRotation)),b.anisotropyMap&&(g.anisotropyMap.value=b.anisotropyMap,t(b.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=b.specularIntensity,g.specularColor.value.copy(b.specularColor),b.specularColorMap&&(g.specularColorMap.value=b.specularColorMap,t(b.specularColorMap,g.specularColorMapTransform)),b.specularIntensityMap&&(g.specularIntensityMap.value=b.specularIntensityMap,t(b.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,b){b.matcap&&(g.matcap.value=b.matcap)}function w(g,b){const I=e.get(b).light;g.referencePosition.value.setFromMatrixPosition(I.matrixWorld),g.nearDistance.value=I.shadow.camera.near,g.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function H2(i,e,t,n){let r={},s={};function o(I,F){const D=F.program;n.uniformBlockBinding(I,D,r[I.id])}function c(I,F){let D=r[I.id];D===void 0&&(x(I),D=h(I),r[I.id]=D,I.addEventListener("dispose",g));const U=F.program;n.updateUBOMapping(I,U);const A=e.render.frame;s[I.id]!==A&&(d(I),s[I.id]=A)}function h(I){const F=i.createBuffer(),D=I.__size,U=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,F),i.bufferData(i.UNIFORM_BUFFER,D,U),i.bindBuffer(i.UNIFORM_BUFFER,null),F}function d(I){const F=r[I.id],D=I.uniforms,U=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,F);for(let A=0,M=D.length;A<M;A++){const C=D[A];if(Array.isArray(C))for(let H=0,N=C.length;H<N;H++)f(C[H],A,H,U);else f(C,A,0,U)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(I,F,D,U){if(_(I,F,D,U)===!0){const A=I.__offset,M=I.value;if(Array.isArray(M)){let C=0;for(let H=0;H<M.length;H++){const N=M[H],q=w(N,!0);m(N,I.__data,C),C+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else m(M,I.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,I.__data)}}function m(I,F,D){typeof I=="number"||typeof I=="boolean"?F[D]=I:I.isMatrix3?(F[D]=I.elements[0],F[D+1]=I.elements[1],F[D+2]=I.elements[2],F[D+3]=0,F[D+4]=I.elements[3],F[D+5]=I.elements[4],F[D+6]=I.elements[5],F[D+7]=0,F[D+8]=I.elements[6],F[D+9]=I.elements[7],F[D+10]=I.elements[8],F[D+11]=0):ArrayBuffer.isView(I)?F.set(I.subarray(0,F.length-D),D):I.toArray(F,D)}function _(I,F,D,U){const A=I.value,M=F+"_"+D;if(Array.isArray(A)){U[M]===void 0&&(U[M]=[]);const C=U[M];let H=!1;for(let N=0;N<A.length;N++)v(A[N],C,N)===!0&&(H=!0);return H}return v(A,U,M)}function v(I,F,D){if(F[D]===void 0)return typeof I=="number"||typeof I=="boolean"?F[D]=I:ArrayBuffer.isView(I)?F[D]=I.slice():F[D]=I.clone(),!0;{const U=F[D];if(typeof I=="number"||typeof I=="boolean"){if(U!==I)return F[D]=I,!0}else{if(ArrayBuffer.isView(I))return!0;if(U.equals(I)===!1)return U.copy(I),!0}}return!1}function x(I){const F=I.uniforms;let D=0;const U=16;for(let M=0,C=F.length;M<C;M++){const H=Array.isArray(F[M])?F[M]:[F[M]];for(let N=0,q=H.length;N<q;N++){const Y=H[N],ie=Array.isArray(Y.value)?Y.value:[Y.value],B=Array.isArray(F[M])||Array.isArray(Y.value);let ne=D;for(let re=0,Se=ie.length;re<Se;re++){const ce=ie[re],de=w(ce,B),ve=D%U,Ye=ve%de.boundary,rt=ve+Ye;D+=Ye,rt!==0&&U-rt<de.storage&&(D+=U-rt),re===0&&(ne=D),D+=de.storage}const oe=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new oe((D-ne)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=ne}}const A=D%U;return A>0&&(D+=U-A),I.__size=D,I.__cache={},this}function w(I,F){const D={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(D.boundary=4,D.storage=4):I.isVector2?(D.boundary=8,D.storage=8):I.isVector3||I.isColor?(D.boundary=16,D.storage=12):I.isVector4?(D.boundary=16,D.storage=16):I.isMatrix3?(D.boundary=16,D.storage=48):I.isMatrix4?(D.boundary=16,D.storage=64):I.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(I)?(D.boundary=16,D.storage=I.byteLength):ft("WebGLRenderer: Unsupported uniform value type.",I),F===!0&&(D.boundary=16,D.storage=Math.ceil(D.storage/16)*16),D}function g(I){const F=I.target;F.removeEventListener("dispose",g),i.deleteBuffer(r[F.id]),delete r[F.id],delete s[F.id]}function b(){for(const I in r)i.deleteBuffer(r[I]);r={},s={}}return{bind:o,update:c,dispose:b}}const G2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let bi=null;function V2(){return bi===null&&(bi=new nu(G2,16,16,Ur,Ci),bi.name="DFG_LUT",bi.minFilter=Mn,bi.magFilter=Mn,bi.wrapS=Ei,bi.wrapT=Ei,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}class W2{constructor(e={}){const{canvas:t=py(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:d=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:_=!1,outputBufferType:v=qn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;const w=v,g=new Set([$c,Kc,Yc]),b=new Set([qn,Ri,ia,ds,Xc,jc]),I=new Uint32Array(4),F=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]};let U=null,A=null;const M=[],C=[];let H=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let q=!1,Y=null,ie=null,B=null,ne=null;this._outputColorSpace=hn;let oe=0,re=0,Se=null,ce=-1,de=null;const ve=new Kt,Ye=new Kt;let rt=null;const ee=new vt(0);let xe=0,ze=t.width,et=t.height,le=1,Le=null,Ft=null;const lt=new Kt(0,0,ze,et),nt=new Kt(0,0,ze,et);let pe=!1;const me=new la,Me=new ru;let Ke=!1,$e=!1;const Re=new Et,Ee=new K,ut=new Kt,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function pt(){return Se===null?le:1}let V=n;function at(S,z){return t.getContext(S,z)}let Je,yt,He,jt,ct,_t,O,P,se,Ce,ye,Be,We,fe,_e,ke,W,X,G,Ie,Ne,Fe,tt;try{const S={alpha:!0,depth:r,stencil:s,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Gc}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",St,!1),t.addEventListener("webglcontextcreationerror",je,!1),V===null){const z="webgl2";if(V=at(z,S),V===null)throw at(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}gt()}catch(S){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",St,!1),t.removeEventListener("webglcontextcreationerror",je,!1),Mt("WebGLRenderer: "+S.message),S}function gt(){Je=new qM(V),Je.init(),Ne=new N2(V,Je),yt=new UM(V,Je,e,Ne),He=new I2(V,Je),yt.reversedDepthBuffer&&_&&He.buffers.depth.setReversed(!0),ie=V.createFramebuffer(),B=V.createFramebuffer(),ne=V.createFramebuffer(),jt=new $M(V),ct=new v2,_t=new D2(V,Je,He,ct,yt,Ne,jt),O=new jM(N),P=new Jb(V),Fe=new NM(V,P),se=new YM(V,P,jt,Fe),Ce=new JM(V,se,P,Fe,jt),X=new ZM(V,yt,_t),_e=new OM(ct),ye=new g2(N,O,Je,yt,Fe,_e),Be=new z2(N,ct),We=new b2,fe=new T2(Je),W=new DM(N,O,He,Ce,x,h),ke=new L2(N,Ce,yt),tt=new H2(V,jt,yt,He),G=new FM(V,Je,jt),Ie=new KM(V,Je,jt),jt.programs=ye.programs,N.capabilities=yt,N.extensions=Je,N.properties=ct,N.renderLists=We,N.shadowMap=ke,N.state=He,N.info=jt}w!==qn&&(H=new eE(w,t.width,t.height,c,r,s));const Te=new k2(N,V);this.xr=Te,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const S=Je.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Je.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(S){S!==void 0&&(le=S,this.setSize(ze,et,!1))},this.getSize=function(S){return S.set(ze,et)},this.setSize=function(S,z,J=!0){if(Te.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}ze=S,et=z,t.width=Math.floor(S*le),t.height=Math.floor(z*le),J===!0&&(t.style.width=S+"px",t.style.height=z+"px"),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,S,z)},this.getDrawingBufferSize=function(S){return S.set(ze*le,et*le).floor()},this.setDrawingBufferSize=function(S,z,J){ze=S,et=z,le=J,t.width=Math.floor(S*J),t.height=Math.floor(z*J),this.setViewport(0,0,S,z)},this.setEffects=function(S){if(w===qn){Mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let z=0;z<S.length;z++)if(S[z].isOutputPass===!0){ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ve)},this.getViewport=function(S){return S.copy(lt)},this.setViewport=function(S,z,J,Q){S.isVector4?lt.set(S.x,S.y,S.z,S.w):lt.set(S,z,J,Q),He.viewport(ve.copy(lt).multiplyScalar(pt()).round())},this.getScissor=function(S){return S.copy(nt)},this.setScissor=function(S,z,J,Q){S.isVector4?nt.set(S.x,S.y,S.z,S.w):nt.set(S,z,J,Q),He.scissor(Ye.copy(nt).multiplyScalar(pt()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(S){He.setScissorTest(pe=S)},this.setOpaqueSort=function(S){Le=S},this.setTransparentSort=function(S){Ft=S},this.getClearColor=function(S){return S.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(S=!0,z=!0,J=!0){let Q=0;if(S){let te=!1;if(Se!==null){const Ve=Se.texture.format;te=g.has(Ve)}if(te){const Ve=Se.texture.type,Qe=b.has(Ve),Ue=W.getClearColor(),Xe=W.getClearAlpha(),it=Ue.r,mt=Ue.g,T=Ue.b;Qe?(I[0]=it,I[1]=mt,I[2]=T,I[3]=Xe,V.clearBufferuiv(V.COLOR,0,I)):(F[0]=it,F[1]=mt,F[2]=T,F[3]=Xe,V.clearBufferiv(V.COLOR,0,F))}else Q|=V.COLOR_BUFFER_BIT}z&&(Q|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&V.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),Y=S},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",St,!1),t.removeEventListener("webglcontextcreationerror",je,!1),W.dispose(),We.dispose(),fe.dispose(),_t.dispose(),ct.dispose(),O.dispose(),Ce.dispose(),se.dispose(),Fe.dispose(),tt.dispose(),ye.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",mr),Te.removeEventListener("sessionend",_r),En.stop()};function qe(S){S.preventDefault(),Mo("WebGLRenderer: Context Lost."),q=!0}function St(){Mo("WebGLRenderer: Context Restored."),q=!1;const S=jt.autoReset,z=ke.enabled,J=ke.autoUpdate,Q=ke.needsUpdate,te=ke.type;gt(),jt.autoReset=S,ke.enabled=z,ke.autoUpdate=J,ke.needsUpdate=Q,ke.type=te}function je(S){Mt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Tt(S){const z=S.target;z.removeEventListener("dispose",Tt),Gt(z)}function Gt(S){Cn(S),ct.remove(S)}function Cn(S){const z=ct.get(S).programs;z!==void 0&&(z.forEach(function(J){ye.releaseProgram(J)}),S.isShaderMaterial&&ye.releaseShaderCache(S))}this.renderBufferDirect=function(S,z,J,Q,te,Ve){z===null&&(z=xt);const Qe=te.isMesh&&te.matrixWorld.determinantAffine()<0,Ue=yn(S,z,J,Q,te);He.setMaterial(Q,Qe);let Xe=J.index,it=1;if(Q.wireframe===!0){if(Xe=se.getWireframeAttribute(J),Xe===void 0)return;it=2}const mt=J.drawRange,T=J.attributes.position;let Ge=mt.start*it,Dt=(mt.start+mt.count)*it;Ve!==null&&(Ge=Math.max(Ge,Ve.start*it),Dt=Math.min(Dt,(Ve.start+Ve.count)*it)),Xe!==null?(Ge=Math.max(Ge,0),Dt=Math.min(Dt,Xe.count)):T!=null&&(Ge=Math.max(Ge,0),Dt=Math.min(Dt,T.count));const Zt=Dt-Ge;if(Zt<0||Zt===1/0)return;Fe.setup(te,Q,Ue,J,Xe);let Ot,Vt=G;if(Xe!==null&&(Ot=P.get(Xe),Vt=Ie,Vt.setIndex(Ot)),te.isMesh)Q.wireframe===!0?(He.setLineWidth(Q.wireframeLinewidth*pt()),Vt.setMode(V.LINES)):Vt.setMode(V.TRIANGLES);else if(te.isLine){let mn=Q.linewidth;mn===void 0&&(mn=1),He.setLineWidth(mn*pt()),te.isLineSegments?Vt.setMode(V.LINES):te.isLineLoop?Vt.setMode(V.LINE_LOOP):Vt.setMode(V.LINE_STRIP)}else te.isPoints?Vt.setMode(V.POINTS):te.isSprite&&Vt.setMode(V.TRIANGLES);if(te.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))Vt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{const mn=te._multiDrawStarts,st=te._multiDrawCounts,bn=te._multiDrawCount,kt=Xe?P.get(Xe).bytesPerElement:1,Ni=ct.get(Q).currentProgram.getUniforms();for(let _n=0;_n<bn;_n++)Ni.setValue(V,"_gl_DrawID",_n),Vt.render(mn[_n]/kt,st[_n])}else if(te.isInstancedMesh)Vt.renderInstances(Ge,Zt,te.count);else if(J.isInstancedBufferGeometry){const mn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,st=Math.min(J.instanceCount,mn);Vt.renderInstances(Ge,Zt,st)}else Vt.render(Ge,Zt)};function Di(S,z,J,Q){Y!==null&&S.isNodeMaterial&&Y.setObject(Q,S),Ke===!0&&_e.setState(S,J,!1),S.transparent===!0&&S.side===Vn&&S.forceSinglePass===!1?(S.side=Wn,S.needsUpdate=!0,Bn(S,z,Q),S.side=ur,S.needsUpdate=!0,Bn(S,z,Q),S.side=Vn):Bn(S,z,Q)}this.compile=function(S,z,J=null){J===null&&(J=S),Y!==null&&Y.renderStart(S,z,J),A=fe.get(J),A.init(z),C.push(A),J.traverseVisible(function(te){te.isLight&&te.layers.test(z.layers)&&(A.pushLight(te),te.castShadow&&A.pushShadow(te))}),S!==J&&S.traverseVisible(function(te){te.isLight&&te.layers.test(z.layers)&&(A.pushLight(te),te.castShadow&&A.pushShadow(te))}),A.setupLights(),Y!==null&&Y.updateLights(A.state.lightsArray),$e=this.localClippingEnabled,Ke=_e.init(this.clippingPlanes,$e),Ke===!0&&_e.setGlobalState(this.clippingPlanes,z),Y!==null&&ke.render(A.state.shadowsArray,J,z);const Q=new Set;return S.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;const Ve=te.material;if(Ve)if(Array.isArray(Ve))for(let Qe=0;Qe<Ve.length;Qe++){const Ue=Ve[Qe];Di(Ue,J,z,te),Q.add(Ue)}else Di(Ve,J,z,te),Q.add(Ve)}),A=C.pop(),Y!==null&&Y.renderEnd(),Q},this.compileAsync=function(S,z,J=null){const Q=this.compile(S,z,J);return new Promise(te=>{function Ve(){if(Q.forEach(function(Qe){const Xe=ct.get(Qe).currentProgram;(Xe===void 0||Xe.isReady())&&Q.delete(Qe)}),Q.size===0){te(S);return}setTimeout(Ve,10)}Je.get("KHR_parallel_shader_compile")!==null?Ve():setTimeout(Ve,10)})};let Yi=null;function Es(S){Yi&&Yi(S)}function mr(){En.stop()}function _r(){En.start()}const En=new qf;En.setAnimationLoop(Es),typeof self<"u"&&En.setContext(self),this.setAnimationLoop=function(S){Yi=S,Te.setAnimationLoop(S),S===null?En.stop():En.start()},Te.addEventListener("sessionstart",mr),Te.addEventListener("sessionend",_r),this.render=function(S,z){if(z!==void 0&&z.isCamera!==!0){Mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;Y!==null&&Y.renderStart(S,z);const J=Te.enabled===!0&&Te.isPresenting===!0,Q=H!==null&&(Se===null||J)&&H.begin(N,Se);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(z),z=Te.getCamera()),S.isScene===!0&&S.onBeforeRender(N,S,z,Se),A=fe.get(S,C.length),A.init(z),A.state.textureUnits=_t.getTextureUnits(),C.push(A),Re.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Me.setFromArrayCamera(z):me.setFromProjectionMatrix(Re,ui,z.reversedDepth),$e=this.localClippingEnabled,Ke=_e.init(this.clippingPlanes,$e),U=We.get(S,M.length),U.init(),M.push(U),this.info.render.frame++,Te.enabled===!0&&Te.isPresenting===!0){const Qe=N.xr.getDepthSensingMesh();Qe!==null&&Ki(Qe,z,-1/0,N.sortObjects)}Ki(S,z,0,N.sortObjects),U.finish(),Y!==null&&Y.updateLights(A.state.lightsArray),N.sortObjects===!0&&U.sort(Le,Ft),ot=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,ot&&W.addToRenderList(U,S),this.info.autoReset===!0&&this.info.reset(),Ke===!0&&_e.beginShadows();const te=A.state.shadowsArray;if(ke.render(te,S,z),Ke===!0&&_e.endShadows(),(Q&&H.hasRenderPass())===!1){const Qe=U.opaque,Ue=U.transmissive;if(A.setupLights(),z.isArrayCamera){const Xe=z.cameras;if(Ue.length>0)for(let it=0,mt=Xe.length;it<mt;it++){const T=Xe[it];kr(Qe,Ue,S,T)}ot&&W.render(S);for(let it=0,mt=Xe.length;it<mt;it++){const T=Xe[it];gr(U,S,T,T.viewport)}}else Ue.length>0&&kr(Qe,Ue,S,z),ot&&W.render(S),gr(U,S,z)}Se!==null&&re===0&&(_t.updateMultisampleRenderTarget(Se),_t.updateRenderTargetMipmap(Se)),Q&&H.end(N),S.isScene===!0&&S.onAfterRender(N,S,z),Fe.resetDefaultState(),ce=-1,de=null,C.pop(),C.length>0?(A=C[C.length-1],_t.setTextureUnits(A.state.textureUnits),Ke===!0&&_e.setGlobalState(N.clippingPlanes,A.state.camera)):A=null,M.pop(),M.length>0?U=M[M.length-1]:U=null,Y!==null&&Y.renderEnd()};function Ki(S,z,J,Q){if(S.visible===!1)return;if(S.layers.test(z.layers)){if(S.isGroup)J=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(z);else if(S.isLight)A.pushLight(S),S.castShadow&&A.pushShadow(S);else if(S.isSprite){const Qe=z.isArrayCamera?Me:me;if(!S.frustumCulled||S.intersectsFrustum(Qe)){Q&&ut.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Re);const Ue=Ce.update(S),Xe=S.material;Xe.visible&&U.push(S,Ue,Xe,J,ut.z,null,z)}}else if(S.isMesh||S.isLine||S.isPoints){const Qe=z.isArrayCamera?Me:me;if(!S.frustumCulled||S.intersectsFrustum(Qe)){const Ue=Ce.update(S),Xe=S.material;if(Q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ut.copy(S.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),ut.copy(Ue.boundingSphere.center)),ut.applyMatrix4(S.matrixWorld).applyMatrix4(Re)),Array.isArray(Xe)){const it=Ue.groups;for(let mt=0,T=it.length;mt<T;mt++){const Ge=it[mt],Dt=Xe[Ge.materialIndex];Dt&&Dt.visible&&U.push(S,Ue,Dt,J,ut.z,Ge,z)}}else Xe.visible&&U.push(S,Ue,Xe,J,ut.z,null,z)}}}const Ve=S.children;for(let Qe=0,Ue=Ve.length;Qe<Ue;Qe++)Ki(Ve[Qe],z,J,Q)}function gr(S,z,J,Q){const{opaque:te,transmissive:Ve,transparent:Qe}=S;A.setupLightsView(J),Ke===!0&&_e.setGlobalState(N.clippingPlanes,J),Q&&He.viewport(ve.copy(Q)),te.length>0&&Ut(te,z,J),Ve.length>0&&Ut(Ve,z,J),Qe.length>0&&Ut(Qe,z,J),He.buffers.depth.setTest(!0),He.buffers.depth.setMask(!0),He.buffers.color.setMask(!0),He.setPolygonOffset(!1)}function kr(S,z,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[Q.id]===void 0){const Ge=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[Q.id]=new di(1,1,{generateMipmaps:!0,type:Ge?Ci:qn,minFilter:wi,samples:Math.max(4,yt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Nt.workingColorSpace})}const Ve=A.state.transmissionRenderTarget[Q.id],Qe=Q.viewport||ve;Ve.setSize(Qe.z*N.transmissionResolutionScale,Qe.w*N.transmissionResolutionScale);const Ue=N.getRenderTarget(),Xe=N.getActiveCubeFace(),it=N.getActiveMipmapLevel();N.setRenderTarget(Ve),N.getClearColor(ee),xe=N.getClearAlpha(),xe<1&&N.setClearColor(16777215,.5),N.clear(),ot&&W.render(J);const mt=N.toneMapping;N.toneMapping=ji;const T=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),A.setupLightsView(Q),Ke===!0&&_e.setGlobalState(N.clippingPlanes,Q),Ut(S,J,Q),_t.updateMultisampleRenderTarget(Ve),_t.updateRenderTargetMipmap(Ve),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Dt=0,Zt=z.length;Dt<Zt;Dt++){const Ot=z[Dt],{object:Vt,geometry:mn,material:st,group:bn}=Ot;if(st.side===Vn&&Vt.layers.test(Q.layers)){const kt=st.side;st.side=Wn,st.needsUpdate=!0,Br(Vt,J,Q,mn,st,bn),st.side=kt,st.needsUpdate=!0,Ge=!0}}Ge===!0&&(_t.updateMultisampleRenderTarget(Ve),_t.updateRenderTargetMipmap(Ve))}N.setRenderTarget(Ue,Xe,it),N.setClearColor(ee,xe),T!==void 0&&(Q.viewport=T),N.toneMapping=mt}function Ut(S,z,J){const Q=z.isScene===!0?z.overrideMaterial:null;for(let te=0,Ve=S.length;te<Ve;te++){const Qe=S[te],{object:Ue,geometry:Xe,group:it}=Qe;let mt=Qe.material;mt.allowOverride===!0&&Q!==null&&(mt=Q),Ue.layers.test(J.layers)&&Br(Ue,z,J,Xe,mt,it)}}function Br(S,z,J,Q,te,Ve){Y!==null&&te.isNodeMaterial&&Y.setObject(S,te),S.onBeforeRender(N,z,J,Q,te,Ve),S.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),te.onBeforeRender(N,z,J,Q,S,Ve),te.transparent===!0&&te.side===Vn&&te.forceSinglePass===!1?(te.side=Wn,te.needsUpdate=!0,N.renderBufferDirect(J,z,Q,te,S,Ve),te.side=ur,te.needsUpdate=!0,N.renderBufferDirect(J,z,Q,te,S,Ve),te.side=Vn):N.renderBufferDirect(J,z,Q,te,S,Ve),S.onAfterRender(N,z,J,Q,te,Ve)}function vr(S){let z=0;for(const J of S)J.texture!==null&&z++;return z}function Bn(S,z,J){z.isScene!==!0&&(z=xt);const Q=ct.get(S),te=A.state.lights,Ve=A.state.shadowsArray,Qe=te.state.version,Ue=ye.getParameters(S,te.state,Ve,z,J,A.state.lightProbeGridArray),Xe=ye.getProgramCacheKey(Ue);let it=Q.programs;Q.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?z.environment:null,Q.fog=z.fog;const mt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;Q.envMap=O.get(S.envMap||Q.environment,mt),Q.envMapRotation=Q.environment!==null&&S.envMap===null?z.environmentRotation:S.envMapRotation,it===void 0&&(S.addEventListener("dispose",Tt),it=new Map,Q.programs=it,Q.programVariants=new Map);let T=it.get(Xe);if(T!==void 0){if(Q.currentProgram===T&&Q.lightsStateVersion===Qe)return br(S,Ue),T}else Ue.uniforms=ye.getUniforms(S),Y!==null&&S.isNodeMaterial&&Y.build(S,J,Ue),S.onBeforeCompile(Ue,N),T=ye.acquireProgram(Ue,Xe),it.set(Xe,T),Q.uniforms=Ue.uniforms;const Ge=Q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ge.clippingPlanes=_e.uniform),br(S,Ue),Q.needsLights=Z(S),Q.lightsStateVersion=Qe,Q.needsLights&&(Ge.ambientLightColor.value=te.state.ambient,Ge.lightProbe.value=te.state.probe,Ge.sunLights.value=te.state.sun,Ge.sunLightShadows.value=te.state.sunShadow,Ge.directionalLights.value=te.state.directional,Ge.directionalLightShadows.value=te.state.directionalShadow,Ge.spotLights.value=te.state.spot,Ge.spotLightShadows.value=te.state.spotShadow,Ge.rectAreaLights.value=te.state.rectArea,Ge.ltc_1.value=te.state.rectAreaLTC1,Ge.ltc_2.value=te.state.rectAreaLTC2,Ge.pointLights.value=te.state.point,Ge.pointLightShadows.value=te.state.pointShadow,Ge.hemisphereLights.value=te.state.hemi,Ge.sunShadowMatrix.value=te.state.sunShadowMatrix,Ge.sunShadowCascade.value=te.state.sunShadowCascade,Ge.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Ge.spotLightMatrix.value=te.state.spotLightMatrix,Ge.spotLightMap.value=te.state.spotLightMap,Ge.pointShadowMatrix.value=te.state.pointShadowMatrix),Q.numLightProbeGrids=vr(A.state.lightProbeGridArray),Q.currentProgram=T,Q.uniformsList=null,T}function yr(S,z,J,Q,te){const Ve=ct.get(S),Qe=Ve.currentProgram.id+","+Q+","+te;let Ue=Ve.programVariants.get(Qe);return Ue===void 0?(Ue=Bn(S,z,J),Ve.programVariants.set(Qe,Ue)):(Ve.currentProgram=Ue,Ve.uniformsList=null,Ve.outputColorSpace=Q,Ve.toneMapping=te),Ue}function ii(S){if(S.uniformsList===null){const z=S.currentProgram.getUniforms();S.uniformsList=po.seqWithValue(z.seq,S.uniforms)}return S.uniformsList}function br(S,z){const J=ct.get(S);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.batchingColor=z.batchingColor,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.instancingMorph=z.instancingMorph,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function yn(S,z,J,Q,te){z.isScene!==!0&&(z=xt),_t.resetTextureUnits();const Ve=z.fog,Qe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?z.environment:null,Ue=Se===null?N.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:Nt.workingColorSpace,Xe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,it=O.get(Q.envMap||Qe,Xe),mt=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,T=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ge=!!J.morphAttributes.position,Dt=!!J.morphAttributes.normal,Zt=!!J.morphAttributes.color;let Ot=ji;Q.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(Ot=N.toneMapping);const Vt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,mn=Vt!==void 0?Vt.length:0,st=ct.get(Q),bn=A.state.lights;if(Ke===!0&&($e===!0||S!==de)){const ht=S===de&&Q.id===ce;_e.setState(Q,S,ht)}let kt=!1,Ni=!1;Q.version===st.__version?st.needsLights&&st.lightsStateVersion!==bn.state.version||te.isBatchedMesh&&st.batching===!1||!te.isBatchedMesh&&st.batching===!0||te.isBatchedMesh&&st.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&st.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&st.instancing===!1||!te.isInstancedMesh&&st.instancing===!0||te.isSkinnedMesh&&st.skinning===!1||!te.isSkinnedMesh&&st.skinning===!0||te.isInstancedMesh&&st.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&st.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&st.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&st.instancingMorph===!1&&te.morphTexture!==null||st.envMap!==it||Q.fog===!0&&st.fog!==Ve||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==_e.numPlanes||st.numIntersection!==_e.numIntersection)||st.vertexAlphas!==mt||st.vertexTangents!==T||st.morphTargets!==Ge||st.morphNormals!==Dt||st.morphColors!==Zt||st.morphTargetsCount!==mn||st.numLightProbeGrids!==vr(A.state.lightProbeGridArray)?kt=!0:(st.outputColorSpace!==Ue||st.toneMapping!==Ot)&&(Ni=!0):(kt=!0,st.__version=Q.version);let _n=st.currentProgram;(kt===!0||Ni===!0)&&(_n=Ni===!0?yr(Q,z,te,Ue,Ot):Bn(Q,z,te),Y&&Q.isNodeMaterial&&Y.onUpdateProgram(Q,_n,st));let zr=!1,qt=!1,zn=!1;const At=_n.getUniforms(),tn=st.uniforms;if(He.useProgram(_n.program)&&(zr=!0,qt=!0,zn=!0),Q.id!==ce&&(ce=Q.id,qt=!0),zr||de!==S){He.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),At.setValue(V,"projectionMatrix",S.projectionMatrix),At.setValue(V,"viewMatrix",S.matrixWorldInverse);const sn=At.map.cameraPosition;sn!==void 0&&sn.setValue(V,Ee.setFromMatrixPosition(S.matrixWorld)),yt.logarithmicDepthBuffer&&At.setValue(V,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&At.setValue(V,"isOrthographic",S.isOrthographicCamera===!0),de!==S&&(de=S,qt=!0,zn=!0)}if(st.needsLights&&(bn.state.sunShadowMap.length>0&&At.setValue(V,"sunShadowMap",bn.state.sunShadowMap,_t),bn.state.directionalShadowMap.length>0&&At.setValue(V,"directionalShadowMap",bn.state.directionalShadowMap,_t),bn.state.spotShadowMap.length>0&&At.setValue(V,"spotShadowMap",bn.state.spotShadowMap,_t),bn.state.pointShadowMap.length>0&&At.setValue(V,"pointShadowMap",bn.state.pointShadowMap,_t)),te.isSkinnedMesh){At.setOptional(V,te,"bindMatrix"),At.setOptional(V,te,"bindMatrixInverse");const ht=te.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),At.setValue(V,"boneTexture",ht.boneTexture,_t))}te.isBatchedMesh&&(At.setOptional(V,te,"batchingTexture"),At.setValue(V,"batchingTexture",te._matricesTexture,_t),At.setOptional(V,te,"batchingIdTexture"),At.setValue(V,"batchingIdTexture",te._indirectTexture,_t),At.setOptional(V,te,"batchingColorTexture"),te._colorsTexture!==null&&At.setValue(V,"batchingColorTexture",te._colorsTexture,_t));const xn=J.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&X.update(te,J,_n),(qt||st.receiveShadow!==te.receiveShadow)&&(st.receiveShadow=te.receiveShadow,At.setValue(V,"receiveShadow",te.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&z.environment!==null&&(tn.envMapIntensity.value=z.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=V2()),qt){if(At.setValue(V,"toneMappingExposure",N.toneMappingExposure),st.needsLights&&j(tn,zn),Ve&&Q.fog===!0&&Be.refreshFogUniforms(tn,Ve),Be.refreshMaterialUniforms(tn,Q,le,et,A.state.transmissionRenderTarget[S.id]),st.needsLights&&st.numLightProbeGrids>0){const ht=D;let sn=0;for(const nn of A.state.lightProbeGridArray)nn.texture!==null&&(ht.textures[sn]=nn.texture,ht.min[sn]=nn.boundingBox.min,ht.max[sn]=nn.boundingBox.max,ht.resolution[sn]=nn.resolution,sn++);for(const nn in ht)ht[nn].length=sn;tn.probesSH.value=ht.textures,tn.probesMin.value=ht.min,tn.probesMax.value=ht.max,tn.probesResolution.value=ht.resolution}po.upload(V,ii(st),tn,_t)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(po.upload(V,ii(st),tn,_t),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&At.setValue(V,"center",te.center),At.setValue(V,"modelViewMatrix",te.modelViewMatrix),At.setValue(V,"normalMatrix",te.normalMatrix),At.setValue(V,"modelMatrix",te.matrixWorld),Q.uniformsGroups!==void 0){const ht=Q.uniformsGroups;for(let sn=0,nn=ht.length;sn<nn;sn++){const ws=ht[sn];tt.update(ws,_n),tt.bind(ws,_n)}}return _n}function j(S,z){S.ambientLightColor.needsUpdate=z,S.lightProbe.needsUpdate=z,S.sunLights.needsUpdate=z,S.sunLightShadows.needsUpdate=z,S.directionalLights.needsUpdate=z,S.directionalLightShadows.needsUpdate=z,S.pointLights.needsUpdate=z,S.pointLightShadows.needsUpdate=z,S.spotLights.needsUpdate=z,S.spotLightShadows.needsUpdate=z,S.rectAreaLights.needsUpdate=z,S.hemisphereLights.needsUpdate=z}function Z(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return re},this.getRenderTarget=function(){return Se},this.setRenderTargetTextures=function(S,z,J){const Q=ct.get(S);Q.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ct.get(S.texture).__webglTexture=z,ct.get(S.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:J,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,z){const J=ct.get(S);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(S,z=0,J=0){Se=S,oe=z,re=J;let Q=null,te=!1,Ve=!1;if(S){const Ue=ct.get(S);if(Ue.__useDefaultFramebuffer!==void 0){He.bindFramebuffer(V.FRAMEBUFFER,Ue.__webglFramebuffer),ve.copy(S.viewport),Ye.copy(S.scissor),rt=S.scissorTest,He.viewport(ve),He.scissor(Ye),He.setScissorTest(rt),ce=-1;return}else if(Ue.__webglFramebuffer===void 0)_t.setupRenderTarget(S);else if(Ue.__hasExternalTextures)_t.rebindTextures(S,ct.get(S.texture).__webglTexture,ct.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const mt=S.depthTexture;if(Ue.__boundDepthTexture!==mt){if(mt!==null&&ct.has(mt)&&(S.width!==mt.image.width||S.height!==mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(S)}}const Xe=S.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ve=!0);const it=ct.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(it[z])?Q=it[z][J]:Q=it[z],te=!0):S.samples>0&&_t.useMultisampledRTT(S)===!1?Q=ct.get(S).__webglMultisampledFramebuffer:Array.isArray(it)?Q=it[J]:Q=it,ve.copy(S.viewport),Ye.copy(S.scissor),rt=S.scissorTest}else ve.copy(lt).multiplyScalar(le).floor(),Ye.copy(nt).multiplyScalar(le).floor(),rt=pe;if(J!==0&&(Q=ie),He.bindFramebuffer(V.FRAMEBUFFER,Q)&&He.drawBuffers(S,Q),He.viewport(ve),He.scissor(Ye),He.setScissorTest(rt),te){const Ue=ct.get(S.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ue.__webglTexture,J)}else if(Ve){const Ue=z;for(let Xe=0;Xe<S.textures.length;Xe++){const it=ct.get(S.textures[Xe]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Xe,it.__webglTexture,J,Ue)}}else if(S!==null&&J!==0){const Ue=ct.get(S.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ue.__webglTexture,J)}ce=-1};function ue(S){const z=ct.get(S);return(z.__readFormat!==S.format||z.__readType!==S.type)&&(z.__readFormat=S.format,z.__readType=S.type,z.__formatReadable=yt.textureFormatReadable(S.format),z.__typeReadable=yt.textureTypeReadable(S.type)),z}this.readRenderTargetPixels=function(S,z,J,Q,te,Ve,Qe,Ue=0){if(!(S&&S.isWebGLRenderTarget)){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=ct.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Qe!==void 0&&(Xe=Xe[Qe],Array.isArray(Xe)&&(Xe=Xe[0])),Xe){He.bindFramebuffer(V.FRAMEBUFFER,Xe);try{const it=S.textures[Ue],mt=it.format,T=it.type;S.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ue);const Ge=ue(it);if(Ge.__formatReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=S.width-Q&&J>=0&&J<=S.height-te&&V.readPixels(z,J,Q,te,Ne.convert(mt),Ne.convert(T),Ve)}finally{const it=Se!==null?ct.get(Se).__webglFramebuffer:null;He.bindFramebuffer(V.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(S,z,J,Q,te,Ve,Qe,Ue=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=ct.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Qe!==void 0&&(Xe=Xe[Qe],Array.isArray(Xe)&&(Xe=Xe[0])),Xe)if(z>=0&&z<=S.width-Q&&J>=0&&J<=S.height-te){He.bindFramebuffer(V.FRAMEBUFFER,Xe);const it=S.textures[Ue],mt=it.format,T=it.type;S.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ue);const Ge=ue(it);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Dt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Dt),V.bufferData(V.PIXEL_PACK_BUFFER,Ve.byteLength,V.STREAM_READ),V.readPixels(z,J,Q,te,Ne.convert(mt),Ne.convert(T),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);const Zt=Se!==null?ct.get(Se).__webglFramebuffer:null;He.bindFramebuffer(V.FRAMEBUFFER,Zt);const Ot=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await my(V,Ot,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Dt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ve),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Dt),V.deleteSync(Ot),Ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,z=null,J=0){const Q=Math.pow(2,-J),te=Math.floor(S.image.width*Q),Ve=Math.floor(S.image.height*Q),Qe=z!==null?z.x:0,Ue=z!==null?z.y:0;_t.setTexture2D(S,0),V.copyTexSubImage2D(V.TEXTURE_2D,J,0,0,Qe,Ue,te,Ve),He.unbindTexture()},this.copyTextureToTexture=function(S,z,J=null,Q=null,te=0,Ve=0){let Qe,Ue,Xe,it,mt,T,Ge,Dt,Zt;const Ot=S.isCompressedTexture?S.mipmaps[Ve]:S.image;if(J!==null)Qe=J.max.x-J.min.x,Ue=J.max.y-J.min.y,Xe=J.isBox3?J.max.z-J.min.z:1,it=J.min.x,mt=J.min.y,T=J.isBox3?J.min.z:0;else{const At=Math.pow(2,-te);Qe=Math.floor(Ot.width*At),Ue=Math.floor(Ot.height*At),S.isDataArrayTexture?Xe=Ot.depth:S.isData3DTexture?Xe=Math.floor(Ot.depth*At):Xe=1,it=0,mt=0,T=0}Q!==null?(Ge=Q.x,Dt=Q.y,Zt=Q.z):(Ge=0,Dt=0,Zt=0);const Vt=Ne.convert(z.format),mn=Ne.convert(z.type);let st;z.isData3DTexture?(_t.setTexture3D(z,0),st=V.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(_t.setTexture2DArray(z,0),st=V.TEXTURE_2D_ARRAY):(_t.setTexture2D(z,0),st=V.TEXTURE_2D),He.activeTexture(V.TEXTURE0),He.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,z.flipY),He.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),He.pixelStorei(V.UNPACK_ALIGNMENT,z.unpackAlignment);const bn=He.getParameter(V.UNPACK_ROW_LENGTH),kt=He.getParameter(V.UNPACK_IMAGE_HEIGHT),Ni=He.getParameter(V.UNPACK_SKIP_PIXELS),_n=He.getParameter(V.UNPACK_SKIP_ROWS),zr=He.getParameter(V.UNPACK_SKIP_IMAGES);He.pixelStorei(V.UNPACK_ROW_LENGTH,Ot.width),He.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ot.height),He.pixelStorei(V.UNPACK_SKIP_PIXELS,it),He.pixelStorei(V.UNPACK_SKIP_ROWS,mt),He.pixelStorei(V.UNPACK_SKIP_IMAGES,T);const qt=S.isDataArrayTexture||S.isData3DTexture,zn=z.isDataArrayTexture||z.isData3DTexture;if(S.isDepthTexture){const At=ct.get(S),tn=ct.get(z),xn=ct.get(At.__renderTarget),ht=ct.get(tn.__renderTarget);He.bindFramebuffer(V.READ_FRAMEBUFFER,xn.__webglFramebuffer),He.bindFramebuffer(V.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let sn=0;sn<Xe;sn++)qt&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ct.get(S).__webglTexture,te,T+sn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ct.get(z).__webglTexture,Ve,Zt+sn)),V.blitFramebuffer(it,mt,it+Qe,mt+Ue,Ge,Dt,Ge+Qe,Dt+Ue,V.DEPTH_BUFFER_BIT,V.NEAREST);He.bindFramebuffer(V.READ_FRAMEBUFFER,null),He.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(te!==0||S.isRenderTargetTexture||ct.has(S)){const At=ct.get(S),tn=ct.get(z);He.bindFramebuffer(V.READ_FRAMEBUFFER,B),He.bindFramebuffer(V.DRAW_FRAMEBUFFER,ne);for(let xn=0;xn<Xe;xn++)qt?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,At.__webglTexture,te,T+xn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,At.__webglTexture,te),zn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,tn.__webglTexture,Ve,Zt+xn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,tn.__webglTexture,Ve),te!==0?V.blitFramebuffer(it,mt,it+Qe,mt+Ue,Ge,Dt,Ge+Qe,Dt+Ue,V.COLOR_BUFFER_BIT,V.NEAREST):zn?V.copyTexSubImage3D(st,Ve,Ge,Dt,Zt+xn,it,mt,Qe,Ue):V.copyTexSubImage2D(st,Ve,Ge,Dt,it,mt,Qe,Ue);He.bindFramebuffer(V.READ_FRAMEBUFFER,null),He.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else zn?S.isDataTexture||S.isData3DTexture?V.texSubImage3D(st,Ve,Ge,Dt,Zt,Qe,Ue,Xe,Vt,mn,Ot.data):z.isCompressedArrayTexture?V.compressedTexSubImage3D(st,Ve,Ge,Dt,Zt,Qe,Ue,Xe,Vt,Ot.data):V.texSubImage3D(st,Ve,Ge,Dt,Zt,Qe,Ue,Xe,Vt,mn,Ot):S.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ve,Ge,Dt,Qe,Ue,Vt,mn,Ot.data):S.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ve,Ge,Dt,Ot.width,Ot.height,Vt,Ot.data):V.texSubImage2D(V.TEXTURE_2D,Ve,Ge,Dt,Qe,Ue,Vt,mn,Ot);He.pixelStorei(V.UNPACK_ROW_LENGTH,bn),He.pixelStorei(V.UNPACK_IMAGE_HEIGHT,kt),He.pixelStorei(V.UNPACK_SKIP_PIXELS,Ni),He.pixelStorei(V.UNPACK_SKIP_ROWS,_n),He.pixelStorei(V.UNPACK_SKIP_IMAGES,zr),Ve===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&V.generateMipmap(st),He.unbindTexture()},this.initRenderTarget=function(S){ct.get(S).__webglFramebuffer===void 0&&_t.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?_t.setTextureCube(S,0):S.isData3DTexture?_t.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?_t.setTexture2DArray(S,0):_t.setTexture2D(S,0),He.unbindTexture()},this.resetState=function(){oe=0,re=0,Se=null,He.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}}const Pr={1:{home:[-1.77137,-1.2684,.68848,.87658,.00144],flipAbove:[1.8229,-.9925,1.6231,-1.6581,.0495],pickCells:[{cell:15,x:-1.15,y:-.16,yaw:6,tcp:[-1.1755,-.1442,.56],potPick:[.006,.5142,.147,.9095,2.6432],potAbove:[.006,-.1428,-.3233,1.6581,2.6432]},{cell:23,x:-1.15,y:0,yaw:7.1,tcp:[-1.16,.0283,.56],potPick:[.6854,.969,-.667,1.2689,2.6432],potAbove:[.6854,.2546,-.7929,1.6581,2.6432]},{cell:7,x:-1.15,y:-.32,yaw:4.9,tcp:[-1.1798,-.3233,.56],potPick:[-.659,1.3052,-1.2885,1.551,2.6432],potAbove:[-.6591,.3576,-.9284,1.6581,2.6432]},{cell:14,x:-1.25,y:-.16,yaw:5.3,tcp:[-1.2747,-.144,.56],potPick:[.0051,1.3293,-1.2885,1.2945,2.6432],potAbove:[.005,.6391,-1.2885,1.5901,2.6432]},{cell:22,x:-1.25,y:0,yaw:6.4,tcp:[-1.2625,.0261,.5601],potPick:[.4992,1.3855,-1.2885,1.0097,2.6432],potAbove:[.4992,.7334,-1.2886,1.3264,2.6432]},{cell:6,x:-1.25,y:-.32,yaw:4.2,tcp:[-1.2783,-.3152,.5601],potPick:[-.4766,1.4073,-1.2885,.9218,2.6432],potAbove:[-.4766,.7617,-1.2885,1.25,2.6432]}],beltAbove:[1.85,-.8441,-.2308,1.6581,-.4984],beltPlace:[1.8501,-.6813,.186,1.6581,-.4984],beltDrop:[1.85009,-.69758,.14432,1.6581,-.4984]},2:{home:[-1.77137,-1.2684,.68848,.87658,.00144],pickHigh:[1.91986,-.918493,.050324,1.658063,1.648651],pick:[1.91986,-.319693,.545733,1.344756,1.619476],lift:[1.91986,-.918493,.050324,1.658063,1.648651],placeHigh:[.483635,-1.178724,-1.288484,-1.344478,.049387],place:[.483631,-1.437163,-1.288525,-1.365517,.049254]},3:{home:[-1.77123,-1.22499,.63603,.92015,-.00146],pickHigh:[.646042,.243519,-1.028475,1.658063,2.841206],pick:[.646058,.804887,-.996939,1.658063,2.841206],lift:[.646042,.243519,-1.028475,1.658063,2.841206],placeHigh:[.529778,-1.139645,-1.288515,-1.4976,.049179],place:[.52978,-1.418285,-1.288514,-1.503033,.049271]}},Nr=Object.freeze({scale:.36,beltZ:.64,inletX:-1,flipX:-.91,pivotZ:.66543335,hopperX:-1.45,hopperZ:.585,potZ:.95,gaugeX:-.46,scanX:-.11,pusherX:.54,pickupX:1.87,holdX:2.41,holdDropX:2.35,holdDropZ:.52,rejectY:-.27,reject2Y:-.27,reviewX:1.62,rejectDropX:.73,rejectDropY:-.27,rejectEndX:.73,rejectEndY:-1.67,reject2DropX:2.04,reject2DropY:-.27,reject2EndX:2.04,reject2EndY:-1.67,upsideDownOffset:.36*.14129645,cameraDistance:.45,fieldWidth:.22,calibrationSites:["cal_0","cal_1","cal_2","cal_3"],cameraNames:["gauge","top","oblique","bottom"]}),mo=Object.freeze(["a1_lift","a1_roll","a2_push","a3_x","a3_y"]),{beltZ:r0,flipX:no,scanX:ts,pusherX:zs,holdDropX:Hs,holdDropZ:X2,rejectY:NT,reviewX:Gs,gaugeX:nr,hopperX:FT,hopperZ:UT,rejectDropX:Nd,rejectDropY:Fd,rejectEndX:j2,rejectEndY:Lr,reject2DropX:q2,reject2DropY:Y2,reject2EndX:K2,reject2EndY:$2}=Nr,Ic=r0+Nr.upsideDownOffset,Ll=.655+Nr.upsideDownOffset,Qn=[0,1,0,0],Ud=Object.fromEntries(mo.map(i=>[i,0])),Z2=11,ln=.85,J2=.12,Rn=.55,Q2=i=>[i,0,r0,0],Hn=(i,e=0)=>[i,e,Ic,Math.PI],Od=(i,e,t)=>i.map((n,r)=>n+(e[r]-n)*t),io=i=>i*i*(3-2*i),ro=new K(0,1,0);function ew(i,e,t,n={}){const r=n.beltSpeedMps??.22,s=n.returnSpeedMps??.55;if(!(Number.isFinite(r)&&r>0))throw Error("Invalid belt speed");const o=e.opt,c=o.timestep;if(o.delete?.(),!Number.isFinite(c)||c<=0)throw Error("Invalid MuJoCo timestep");function h(j,Z){const ue=i.mj_name2id(e,i.mjtObj[j].value,Z);if(ue<0)throw Error("Missing MuJoCo element: "+Z);return ue}const d=Object.fromEntries(mo.map(j=>{const Z=h("mjOBJ_JOINT",j),ue=h("mjOBJ_ACTUATOR",j+"_drive"),S=e.actuator_ctrlrange;return[j,{q:e.jnt_qposadr[Z],drive:ue,min:S[2*ue],max:S[2*ue+1]}]})),f=Array.from({length:Z2},(j,Z)=>{const ue="crab"+String(Z).padStart(2,"0"),S=h("mjOBJ_JOINT",ue+"_free");return{bodyId:h("mjOBJ_BODY",ue),q:e.jnt_qposadr[S],v:e.jnt_dofadr[S]}}),m=Array(f.length).fill(null),_=new Set,v=[],x={...Ud};let w="idle",g=null,b=null,I=[],F=null,D=0,U=0,A=null,M=null,C=null,H=null,N=null,q=0,Y=null,ie=null,B=null,ne=!1,oe=!1,re=!1;const Se=j=>t.qpos[d[j].q],ce=()=>Object.fromEntries(mo.map(j=>[j,Se(j)])),de=(j,Z={})=>v.push({seq:v.length+1,time:t.time,id:g?.id??null,type:j,...Z});function ve(j){w=j,g&&(g.stage=j)}const Ye=["shoulder_pan","shoulder_lift","elbow_flex","wrist_flex","wrist_roll","gripper"],rt=[1,2,3].map(j=>({drives:Ye.map(Z=>h("mjOBJ_ACTUATOR","r"+j+"_"+Z)),tip:h("mjOBJ_SITE","r"+j+"_tcp"),rollQ:e.jnt_qposadr[h("mjOBJ_JOINT","r"+j+"_wrist_roll")]})),ee={0:null,1:null,2:null},xe={0:null,1:null,2:null},ze={0:null,1:null,2:null},et=[[...Pr[1].home,ln],[...Pr[2].home,ln],[...Pr[3].home,ln]];let le=null,Le=0,Ft=null,lt=[],nt=null,pe=null,me=0,Me=null,Ke=null,$e=null,Re=null,Ee=null,ut=nr,xt=[],ot=null,pt=null,V=0,at=null,Je=null,yt=null;const He=[],jt=[],ct=[],_t={},O=rt.flatMap((j,Z)=>Ye.map((ue,S)=>({name:"r"+(Z+1)+"_"+ue,id:j.drives[S],q:e.jnt_qposadr[h("mjOBJ_JOINT","r"+(Z+1)+"_"+ue)]})));function P(j){const Z=rt[j].tip,ue=Z*3,S=Z*9,z=t.site_xmat,J=t.site_xpos;return new Et().set(z[S],z[S+1],z[S+2],J[ue],z[S+3],z[S+4],z[S+5],J[ue+1],z[S+6],z[S+7],z[S+8],J[ue+2],0,0,0,1)}function se(j,Z){const[ue,S,z,J]=Z.pose,Q=Z.orientation??new zt().setFromAxisAngle(new K(0,1,0),J).toArray(),te=new Et().compose(new K(ue,S,z),new zt(...Q),new K(1,1,1));le={sample:Z,i:j,relative:P(j).invert().multiply(te)}}function Ce(){if(le){const{i:j,sample:Z,relative:ue}=le,S=P(j).multiply(ue),z=new K,J=new zt;S.decompose(z,J,new K),Z.pose=[z.x,z.y,z.z,Z.pose[3]],Z.orientation=J.toArray()}if(Ft){const j=Ft.sample,Z=P(0).multiply(Ft.relative),ue=new K,S=new zt;Z.decompose(ue,S,new K),j.pose=[ue.x,ue.y,ue.z,j.pose[3]],j.orientation=S.toArray()}if(yt){const j=yt.sample,Z=P(1).multiply(yt.relative),ue=new K,S=new zt;Z.decompose(ue,S,new K),j.pose=[ue.x,ue.y,ue.z,j.pose[3]],j.orientation=S.toArray()}}function ye(j){const[Z,ue,S,z]=j.pose,J=j.orientation??new zt().setFromAxisAngle(new K(0,1,0),z).toArray(),Q=new Et().compose(new K(Z,ue,S),new zt(...J),new K(1,1,1));yt={sample:j,relative:P(1).invert().multiply(Q)}}function Be(j){const[Z,ue,S,z]=j.pose,J=j.orientation??new zt().setFromAxisAngle(new K(0,1,0),z).toArray(),Q=new Et().compose(new K(Z,ue,S),new zt(...J),new K(1,1,1));Ft={sample:j,relative:P(0).invert().multiply(Q)}}function We(j){return j===0?Q2(no):Hn(j===1?zs:Gs)}function fe(j){if(w!=="manual"||le)throw Error("請先放開蟹再轉工位");Le=j,m[0]={id:"DEMO",bodyIndex:0,stage:"manual",pose:We(j)},W(),i.mj_forward(e,t)}function _e(j){if(w!=="manual")throw Error("請先切換手動模式");if(j){const Z=g??m[0],ue=P(Le).elements;if(Math.hypot(ue[12]-Z.pose[0],ue[13]-Z.pose[1],ue[14]-Z.pose[2])>.065)throw Error("請先將夾爪移近蟹殼");le||se(Le,Z)}else{if(g&&(!le||Math.abs(g.pose[1]+.15)>.35))throw Error("請將蟹移到副帶上方再放開");le=null,g&&(g.orientation=null,En("reject"))}_t["r"+(Le+1)+"_gripper"]=j?J2:ln}function ke(){const j=t.ctrl;for(let Z=0;Z<3;Z++){const ue=ee[Z]??et[Z];rt[Z].drives.forEach((S,z)=>{j[S]=ue[z]})}if(w==="manual")for(const Z of O)j[Z.id]=_t[Z.name];for(const Z of mo)j[d[Z].drive]=x[Z]}function W(){const j=t.qpos,Z=t.qvel;for(let ue=0;ue<f.length;ue++){const{q:S,v:z}=f[ue],J=Ue=>{const Xe=Ue%4,it=Math.floor(Ue/4)%3,mt=Math.floor(Ue/12)%2;return[-1.45+(Xe-1.5)*.19,(it-1)*.26,.598+mt*.022,Ue%7*.45]},[Q,te,Ve,Qe]=m[ue]?.pose??J(ue);if(j[S]=Q,j[S+1]=te,j[S+2]=Ve,j[S+3]=Math.cos(Qe/2),j[S+4]=0,j[S+5]=Math.sin(Qe/2),j[S+6]=0,m[ue]?.orientation){const[Ue,Xe,it,mt]=m[ue].orientation;j.set([mt,Ue,Xe,it],S+3)}Z.fill(0,z,z+6)}}function X(){if(b=I.shift()??null,!b){const j=F;F=null,j?.();return}if(U=0,A={...x},M=g?.pose.slice(),b.spin&&g){C=g.orientation?g.orientation.slice():new zt().setFromAxisAngle(ro,g.pose[3]).toArray();const j=ee[0]??et[0];H={from:j[4],to:b.arm?b.arm.to[4]:j[4]}}if(b.release&&g&&(le=null,g.orientation=null,g.pose=b.release.slice()),b.drop&&g&&(N={pose:g.pose.slice(0,4),q:g.orientation?g.orientation.slice():new zt().setFromAxisAngle(ro,g.pose[3]).toArray()},le=null),le&&!b.follow&&b.to&&(le.i===0&&b.name==="to_scan"&&(M[3]=Math.PI),le.sample.orientation=null,le=null),b.arm){const j=b.arm.index;xe[j]=ee[j]?ee[j].slice():et[j].slice(),ze[j]=b.arm.to.slice(),ee[j]||(ee[j]=xe[j].slice())}b.follow&&!le&&b.name==="a1_lift"&&se(0,g),ve(b.name)}function G(j,Z){I=j,F=Z,X()}function Ie(j,Z){lt=j,pe=Z,Ne()}function Ne(){if(nt=lt.shift()??null,!nt){const j=pe;pe=null,j?.();return}if(me=0,nt.arm&&(xe[0]=ee[0]?ee[0].slice():et[0].slice(),ze[0]=nt.arm.to.slice(),ee[0]||(ee[0]=xe[0].slice())),nt.spin&&Re){Me=Re.orientation?Re.orientation.slice():new zt().setFromAxisAngle(ro,Re.pose[3]).toArray();const j=ee[0]??et[0];Ke={from:j[4],to:nt.arm?nt.arm.to[4]:j[4]}}nt.drop&&Re&&($e={pose:Re.pose.slice(0,4),q:Re.orientation?Re.orientation.slice():new zt().setFromAxisAngle(ro,Re.pose[3]).toArray()},Ft=null)}function Fe(j,Z){xt=j,pt=Z,tt()}function tt(){if(ot=xt.shift()??null,!ot){const j=pt;pt=null,j?.();return}V=0,ot.arm&&(xe[1]=ee[1]?ee[1].slice():et[1].slice(),ze[1]=ot.arm.to.slice(),ee[1]||(ee[1]=xe[1].slice())),ot.to&&Je&&(at=Je.pose.slice()),ot.release&&Je&&(yt=null,Je.orientation=null,Je.pose=ot.release.slice())}function gt(j,Z,ue,S=r,z){return{name:j,duration:Math.max(c,ue/S),targets:{},to:Z,follow:z}}function Te(j,Z,ue,S){return{name:j,duration:Z,targets:ue,follow:S}}function qe(j,Z,ue,S){return{name:Z,duration:S,targets:{},arm:{index:j,to:ue}}}function St(j,Z,ue,S,z){return{name:Z,duration:S,targets:{},arm:{index:j,to:ue},spin:z}}function je(j,Z,ue,S,z){return{name:Z,duration:S,targets:{},arm:{index:j,to:ue},hold:z}}function Tt(j,Z,ue,S,z){return{name:Z,duration:S,targets:{},arm:{index:j,to:ue},drop:z}}function Gt(j,Z,ue){return{name:j,duration:ue,targets:{},arm:{index:1,to:Z}}}function Cn(j,Z,ue,S=r){return{name:j,duration:Math.max(c,ue/S),targets:{},to:Z}}function Di(j){if(w!=="idle")throw Error("Line is busy");if(typeof j!="string"||!j.trim()||_.has(j))throw Error("Expected a unique specimen ID");B=null,ne=!1,oe=!1,re=!1;for(let J=0;J<m.length;J++)m[J]?.stage==="completed"&&(m[J]=null);const Z=m.indexOf(null);if(Z<0)throw Error("No free specimen proxy");_.add(j);const ue=Pr[1],S=ue.pickCells[q++%ue.pickCells.length];Y=S.cell;const z=new zt().setFromAxisAngle(new K(0,0,1),S.yaw).toArray();return g={id:j,bodyIndex:Z,stage:"pot",decision:null,pose:[S.x,S.y,.57,0],orientation:z},m[Z]=g,de("started",{bodyIndex:Z,beltSpeedMps:r,pickCell:Y}),G([qe(0,"a1_above",[...S.potAbove,ln],.95),qe(0,"a1_down",[...S.potPick,ln],.6),qe(0,"a1_close",[...S.potPick,Rn],.35)],()=>{se(0,g),G([qe(0,"a1_lift",[...S.potAbove,Rn],.6),St(0,"a1_carry",[...ue.beltAbove,Rn],1.45,Qn),je(0,"a1_lower",[...ue.beltDrop,Rn],.7,Qn),Tt(0,"a1_open",[...ue.beltDrop,ln],.35,Hn(no)),qe(0,"a1_home",[...ue.home,ln],.9),gt("to_gauge",Hn(nr),Math.abs(nr-no))],()=>{g.pose=Hn(nr),ve("measure"),de("measure_ready",{bodyIndex:g.bodyIndex,flipRadians:Math.PI})})}),W(),i.mj_forward(e,t),yn()}function Yi(j){if(w==="manual"||w==="fault")throw Error("Auto pick unavailable");if(nt||Re||Ee)throw Error("Arm 1 is busy");if(typeof j!="string"||!j.trim()||_.has(j))throw Error("Expected a unique specimen ID");for(let Q=0;Q<m.length;Q++)m[Q]?.stage==="completed"&&(m[Q]=null);const Z=m.indexOf(null);if(Z<0)throw Error("No free specimen proxy");_.add(j);const ue=Pr[1],S=ue.pickCells[q++%ue.pickCells.length];Y=S.cell;const z=new zt().setFromAxisAngle(new K(0,0,1),S.yaw).toArray(),J={id:j,bodyIndex:Z,stage:"queued",cell:S.cell,pose:[S.x,S.y,.57,0],orientation:z};return m[Z]=J,Re=J,Ie([qe(0,"q_above",[...S.potAbove,ln],.95),qe(0,"q_down",[...S.potPick,ln],.6),qe(0,"q_close",[...S.potPick,Rn],.35)],()=>{Be(J),Ie([qe(0,"q_lift",[...S.potAbove,Rn],.6),St(0,"q_carry",[...ue.beltAbove,Rn],1.45,Qn),je(0,"q_lower",[...ue.beltDrop,Rn],.7,Qn),Tt(0,"q_open",[...ue.beltDrop,ln],.35,Hn(no)),qe(0,"q_home",[...ue.home,ln],.9)],()=>{Ee=Re,Re=null})}),W(),i.mj_forward(e,t),yn()}function Es(){if(!Ee)throw Error("No queued crab");if(w!=="idle")throw Error("Line is busy");if(ot||He.length)throw Error("Arm 2 is busy");const j=Ee;Ee=null,B=null,ne=!1,oe=!1,re=!1,g=j,j.stage="intake",de("started",{bodyIndex:j.bodyIndex,beltSpeedMps:r,pickCell:j.cell??null});const Z=j.pose[0];return G([gt("to_gauge",Hn(nr),Math.max(0,Math.abs(nr-Z)))],()=>{g.pose=Hn(nr),ve("measure"),de("measure_ready",{bodyIndex:g.bodyIndex,flipRadians:Math.PI})}),W(),i.mj_forward(e,t),yn()}function mr(j){if(ot||Je){He.push(j);return}const Z=Pr[2];Je=j;const ue=j.pose[0];Fe([Cn("r_in",Hn(zs),Math.abs(zs-ue),r),Gt("r_above",[...Z.pickHigh,ln],.85),Gt("r_down",[...Z.pick,ln],.5),Gt("r_close",[...Z.pick,Rn],.35)],()=>{ye(j),Fe([{...Gt("r_lift",[...Z.lift,Rn],.6),hold:Qn},{...Gt("r_carry",[...Z.placeHigh,Rn],.95),hold:Qn},{...Gt("r_lower",[...Z.place,Rn],.55),hold:Qn},{...Gt("r_open",[...Z.place,ln],.35),hold:Qn,release:[Nd,Fd,Ll,Math.PI]},Gt("r_home",[...Z.home,ln],.85)],()=>{ct.push({sample:j,phase:"out"}),Je=null,He.length&&mr(He.shift())})})}function _r(){if(w!=="measure")throw Error("Specimen is not at the gauge station");return G([gt("to_scan",Hn(ts),Math.abs(ts-nr))],()=>{g.pose=Hn(ts),ve("scan"),de("scan_ready",{bodyIndex:g.bodyIndex,flipRadians:Math.PI})}),yn()}function En(j,Z=g){const ue=j==="release"?"hold":"return",S=Z;S.stage="completed",S.decision=j,de("completed",{id:S.id,outcome:j,destination:ue,bodyIndex:S.bodyIndex,position:S.pose.slice(0,3)}),g===S&&(g=null,w="idle")}function Ki(j,Z,ue,S,z,J,Q){const te=Pr[String(j+1)],Ve=[...te.pick,ln],Qe=[...te.pick,Rn],Ue=[...te.place,ln];G([qe(j,J+"_above",[...te.pickHigh,ln],.85),qe(j,J+"_down",Ve,.5),qe(j,J+"_close",Qe,.35)],()=>{se(j,g),G([{...qe(j,J+"_lift",[...te.lift,Rn],.6),hold:Qn},{...qe(j,J+"_carry",[...te.placeHigh,Rn],.95),hold:Qn},{...qe(j,J+"_lower",[...te.place,Rn],.55),hold:Qn},{...qe(j,J+"_open",Ue,.35),hold:Qn}],()=>{le=null,g.pose=[Z,ue,Ll,Math.PI],g.orientation=null;const Xe=Ll,it=Math.sign(z-ue)||1,mt=z+it*.25;G([qe(j,J+"_home",[...te.home,ln],.85),gt(J+"_out",[S,z,Xe,Math.PI],Math.hypot(S-Z,z-ue),s),gt(J+"_off",[S,mt,Xe,Math.PI],.25,s),gt(J+"_fall",[S,mt,-1.6,Math.PI],Math.abs(Xe+1.6),1.15)],()=>Q())})})}function gr(j){B=g.id,ne=!1,oe=!1,re=!1;const Z=[gt("to_review",Hn(Gs),Gs-ts)];j&&Z.unshift(j),G(Z,kr)}function kr(){if(ne){G([gt("to_hold",Hn(Hs),Hs-Gs),gt("drop",[Hs,0,.06,Math.PI],Math.abs(X2-.06),.8)],()=>En("release"));return}oe||(re=!0,de("review_timeout",{bodyIndex:g.bodyIndex,caseId:g.id})),Ki(2,q2,Y2,K2,$2,"a3",()=>En("reject"))}function Ut(j,Z={}){if(w!=="scan")throw Error("Specimen is not at capture station");if(!["release","reject","review"].includes(j))throw Error("Invalid decision");const ue=g;ue.decision=j;const S=Z.review===!0&&j!=="reject";return de("decision",{outcome:j,mode:"auto",review:S}),j==="reject"?(ue.stage="rejecting",g=null,w="idle",mr(ue)):S?gr(null):(ue.stage="departing",jt.push({sample:ue,dropping:!1,t:0}),g=null,w="idle"),W(),i.mj_forward(e,t),yn()}function Br(j){if(w!=="scan")throw Error("Specimen is not at capture station");if(!["release","reject","review"].includes(j))throw Error("Invalid decision");g.decision=j,de("decision",{outcome:j});const Z=Te("a1_retract",.85,{a1_roll:0});return j==="reject"?G([Z,gt("to_eject",Hn(zs),zs-ts)],()=>{Ki(1,Nd,Fd,j2,Lr,"a2",()=>En("reject"))}):gr(Z),yn()}function vr(j){if(w!=="to_review")throw Error("未有進行中的人工覆核");if(oe)throw Error("這一宗已覆核");return oe=!0,ne=!!j,de(j?"review_pass":"review_fail",{bodyIndex:g.bodyIndex,caseId:g.id}),yn()}function Bn(j){if(j){if(w==="manual")return yn();if(w!=="idle")throw Error("Manual setup requires an empty idle workcell");w="manual";for(const Z of O)_t[Z.name]=t.ctrl[Z.id];fe(0),de("manual_started")}else if(w==="manual"){if(g)throw Error("請先完成副帶交接");le=null,m[0]=null,G([Te("manual_home",1.2,Ud)],()=>{w="idle",de("manual_ended")})}return yn()}function yr(j,Z){if(w!=="manual")throw Error("Manual mode is disabled");const ue=O.find(z=>z.name===j);if(ue){const z=e.actuator_ctrlrange;Z>=z[ue.id*2]&&Z<=z[ue.id*2+1]&&(_t[j]=Z);return}const S=d[j];if(!S||!Number.isFinite(Z)||Z<S.min||Z>S.max)throw Error("Joint target is outside its actuator range");x[j]=Z,ke()}function ii(){if(b){U+=c;const j=Math.min(1,U/b.duration);for(const[Z,ue]of Object.entries(b.targets))x[Z]=A[Z]+(ue-A[Z])*io(j);if(b.arm){const Z=b.arm.index;for(let ue=0;ue<6;ue++)ee[Z][ue]=xe[Z][ue]+(ze[Z][ue]-xe[Z][ue])*io(j)}if(b.drop&&g){const Z=j*j,ue=b.drop,S=N.pose;g.pose=[S[0],S[1],S[2]+(ue[2]-S[2])*Z,ue[3]],g.orientation=j>=1?null:N.q.slice()}}if(nt){me+=c;const j=Math.min(1,me/nt.duration);if(nt.arm)for(let Z=0;Z<6;Z++)ee[0][Z]=xe[0][Z]+(ze[0][Z]-xe[0][Z])*io(j);if(nt.drop&&Re&&$e){const Z=j*j,ue=nt.drop,S=$e.pose;Re.pose=[S[0],S[1],S[2]+(ue[2]-S[2])*Z,ue[3]],Re.orientation=j>=1?null:$e.q.slice()}}if(ot){V+=c;const j=Math.min(1,V/ot.duration);if(ot.arm)for(let Z=0;Z<6;Z++)ee[1][Z]=xe[1][Z]+(ze[1][Z]-xe[1][Z])*io(j);ot.to&&Je&&at&&(Je.pose=Od(at,ot.to,j))}if(ke(),i.mj_step(e,t),b&&(b.follow&&!le&&(g.pose=b.follow()),b.to&&(g.pose=Od(M,b.to,Math.min(1,U/b.duration)))),Ce(),b&&g){if(b.hold)g.orientation=b.hold.slice();else if(b.spin&&le&&H){const j=H.from-H.to,Z=ee[0]?ee[0][4]:H.to,ue=Math.abs(j)>1e-6?Math.min(1,Math.max(0,(H.from-Z)/j)):1,S=new zt(...C).slerp(new zt(...b.spin),ue);g.orientation=S.toArray()}}if(nt&&Re){if(nt.hold)Re.orientation=nt.hold.slice();else if(nt.spin&&Ft&&Ke){const j=Ke.from-Ke.to,Z=ee[0]?ee[0][4]:Ke.to,ue=Math.abs(j)>1e-6?Math.min(1,Math.max(0,(Ke.from-Z)/j)):1,S=new zt(...Me).slerp(new zt(...nt.spin),ue);Re.orientation=S.toArray()}}ot&&Je&&ot.hold&&(Je.orientation=ot.hold.slice()),b&&U+1e-9>=b.duration&&(Object.entries(b.targets).every(([Z,ue])=>Math.abs(Se(Z)-ue)<=(Z==="a1_roll"?.035:.0025))?X():U>b.duration+4&&(ie="Actuator tracking timeout at "+w,de("fault",{reason:ie,joints:ce(),targets:{...x}}),b=null,ve("fault"))),nt&&me+1e-9>=nt.duration&&Ne(),ot&&V+1e-9>=ot.duration&&tt();for(let j=jt.length-1;j>=0;j--){const Z=jt[j],ue=Z.sample;if(!Z.dropping)ue.pose[0]<Hs?ue.pose[0]=Math.min(Hs,ue.pose[0]+r*c):(Z.dropping=!0,Z.t=0);else{Z.t+=c;const S=Math.min(1,Z.t/.8),z=S*S;ue.pose[2]=Ic+(.06-Ic)*z,S>=1&&(En("release",ue),jt.splice(j,1))}}for(let j=ct.length-1;j>=0;j--){const Z=ct[j],ue=Z.sample;Z.phase==="out"?(ue.pose[1]=Math.max(Lr,ue.pose[1]-s*c),ue.pose[1]<=Lr&&(ue.pose[1]=Lr,Z.phase="off")):Z.phase==="off"?(ue.pose[1]=Math.max(Lr-.25,ue.pose[1]-s*c),ue.pose[1]<=Lr-.25&&(ue.pose[1]=Lr-.25,Z.phase="fall")):(ue.pose[2]-=1.15*c,ue.pose[2]<=-1.6&&(ue.pose[2]=-1.6,En("reject",ue),ct.splice(j,1)))}if(Ee&&!Re){const j=g?g.pose[0]:ts,Z=Math.min(ut,j-.3);Ee.pose[0]<Z&&(Ee.pose[0]=Math.min(Z,Ee.pose[0]+r*c))}W()}function br(j){if(!Number.isFinite(j)||j<0||j>60)throw Error("Invalid simulation interval");for(D+=j;D+1e-12>=c;)ii(),D-=c;return i.mj_forward(e,t),yn()}function yn(){const j=m.filter(Boolean).map(Z=>({...Z,pose:Z.pose.slice(),bodyId:f[Z.bodyIndex].bodyId}));return{phase:w,activeId:g?.id??null,activeBodyIndex:g?.bodyIndex??null,pickCell:Y,armBusy:!!nt,arm2Busy:!!ot||He.length>0,pickJob:Re?{id:Re.id,bodyIndex:Re.bodyIndex,cell:Re.cell}:null,queued:Ee?{id:Ee.id,bodyIndex:Ee.bodyIndex,cell:Ee.cell}:null,review:{id:B,open:w==="to_review",decided:oe,passed:ne,timeout:re,remaining:w==="to_review"&&g?Math.max(0,(Gs-g.pose[0])/r):0},samples:j,joints:ce(),targets:{...x},events:v.slice(),armPositions:Object.fromEntries(O.map(Z=>[Z.name,t.qpos[Z.q]])),armTargets:{..._t},attached:le?.i??null,manualArm:Le,time:t.time,beltSpeedMps:r,fault:ie}}return W(),ke(),i.mj_forward(e,t),{manualStage:fe,manualGrip:_e,start:Di,queuePick:Yi,promoteQueued:Es,measureComplete:_r,decide:Br,decideAuto:Ut,reviewDecision:vr,update:br,snapshot:yn,setManual:Bn,setManualTarget:yr}}const kd={type:"change"},fu={type:"start"},s0={type:"end"},so=new da,Bd=new Vi,tw=Math.cos(70*Eo.DEG2RAD),un=new K,Gn=2*Math.PI,Ht={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Il=1e-6;class nw extends $b{constructor(e,t=null){super(e,t),this.state=Ht.NONE,this.target=new K,this.cursor=new K,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:rs.ROTATE,MIDDLE:rs.DOLLY,RIGHT:rs.PAN},this.touches={ONE:is.ROTATE,TWO:is.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new K,this._lastQuaternion=new zt,this._lastTargetPosition=new K,this._quat=new zt().setFromUnitVectors(e.up,new K(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new hd,this._sphericalDelta=new hd,this._scale=1,this._panOffset=new K,this._rotateStart=new bt,this._rotateEnd=new bt,this._rotateDelta=new bt,this._panStart=new bt,this._panEnd=new bt,this._panDelta=new bt,this._dollyStart=new bt,this._dollyEnd=new bt,this._dollyDelta=new bt,this._dollyDirection=new K,this._mouse=new bt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=rw.bind(this),this._onPointerDown=iw.bind(this),this._onPointerUp=sw.bind(this),this._onContextMenu=dw.bind(this),this._onMouseWheel=lw.bind(this),this._onKeyDown=cw.bind(this),this._onTouchStart=uw.bind(this),this._onTouchMove=hw.bind(this),this._onMouseDown=aw.bind(this),this._onMouseMove=ow.bind(this),this._interceptControlDown=fw.bind(this),this._interceptControlUp=pw.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ht.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(kd),this.update(),this.state=Ht.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;un.copy(t).sub(this.target),un.applyQuaternion(this._quat),this._spherical.setFromVector3(un),this.autoRotate&&this.state===Ht.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Gn:n>Math.PI&&(n-=Gn),r<-Math.PI?r+=Gn:r>Math.PI&&(r-=Gn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(un.setFromSpherical(this._spherical),un.applyQuaternion(this._quatInverse),t.copy(this.target).add(un),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const c=un.length();o=this._clampDistance(c*this._scale);const h=c-o;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),s=!!h}else if(this.object.isOrthographicCamera){const c=new K(this._mouse.x,this._mouse.y,0);c.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=h!==this.object.zoom;const d=new K(this._mouse.x,this._mouse.y,0);d.unproject(this.object),this.object.position.sub(d).add(c),this.object.updateMatrixWorld(),o=un.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(so.origin.copy(this.object.position),so.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(so.direction))<tw?this.object.lookAt(this.target):(Bd.setFromNormalAndCoplanarPoint(this.object.up,this.target),so.intersectPlane(Bd,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Il||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Il||this._lastTargetPosition.distanceToSquared(this.target)>Il?(this.dispatchEvent(kd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Gn/60*this.autoRotateSpeed*e:Gn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){un.setFromMatrixColumn(t,0),un.multiplyScalar(-e),this._panOffset.add(un)}_panUp(e,t){this.screenSpacePanning===!0?un.setFromMatrixColumn(t,1):(un.setFromMatrixColumn(t,0),un.crossVectors(this.object.up,un)),un.multiplyScalar(e),this._panOffset.add(un)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;un.copy(r).sub(this.target);let s=un.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,o=n.width,c=n.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/c)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,c=(e.pageY+t.y)*.5;this._updateZoomParameters(o,c)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new bt,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function iw(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function rw(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function sw(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(s0),this.state=Ht.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function aw(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case rs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ht.DOLLY;break;case rs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ht.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ht.ROTATE}break;case rs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ht.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ht.PAN}break;default:this.state=Ht.NONE}this.state!==Ht.NONE&&this.dispatchEvent(fu)}function ow(i){switch(this.state){case Ht.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ht.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function lw(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ht.NONE||(i.preventDefault(),this.dispatchEvent(fu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(s0))}function cw(i){this.enabled!==!1&&this._handleKeyDown(i)}function uw(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case is.ROTATE:if(this.enableRotate===!1){this.state=Ht.NONE;break}this._handleTouchStartRotate(i),this.state=Ht.TOUCH_ROTATE;break;case is.PAN:if(this.enablePan===!1){this.state=Ht.NONE;break}this._handleTouchStartPan(i),this.state=Ht.TOUCH_PAN;break;default:this.state=Ht.NONE}break;case 2:switch(this.touches.TWO){case is.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ht.TOUCH_DOLLY_PAN;break;case is.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ht.TOUCH_DOLLY_ROTATE;break;default:this.state=Ht.NONE}break;default:this.state=Ht.NONE}this.state!==Ht.NONE&&this.dispatchEvent(fu)}function hw(i){switch(this._trackPointer(i),this.state){case Ht.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ht.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ht.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ht.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ht.NONE}}function dw(i){this.enabled!==!1&&i.preventDefault()}function fw(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function pw(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function zd(i,e){if(e===iy)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Tc||e===Ef){let t=i.getIndex();if(t===null){const s=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)s.push(c);i.setIndex(s),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,r=[];if(e===Tc)for(let s=1;s<=n;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function mw(i){const e=new Map,t=new Map,n=i.clone();return a0(i,n,function(r,s){e.set(s,r),t.set(r,s)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;const s=r,o=e.get(r),c=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=c.map(function(h){return t.get(h)}),s.bind(s.skeleton,s.bindMatrix)}),n}function a0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)a0(i.children[n],e.children[n],t)}class _w extends Ss{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new xw(t)}),this.register(function(t){return new Sw(t)}),this.register(function(t){return new Mw(t)}),this.register(function(t){return new Iw(t)}),this.register(function(t){return new Dw(t)}),this.register(function(t){return new Nw(t)}),this.register(function(t){return new ww(t)}),this.register(function(t){return new Tw(t)}),this.register(function(t){return new Aw(t)}),this.register(function(t){return new Rw(t)}),this.register(function(t){return new bw(t)}),this.register(function(t){return new Cw(t)}),this.register(function(t){return new Ew(t)}),this.register(function(t){return new Lw(t)}),this.register(function(t){return new Pw(t)}),this.register(function(t){return new vw(t)}),this.register(function(t){return new Hd(t,It.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Hd(t,It.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Fw(t)})}load(e,t,n,r){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const d=ea.extractUrlBase(e);o=ea.resolveURL(d,this.path)}else o=ea.extractUrlBase(e);this.manager.itemStart(e);const c=function(d){r?r(d):console.error(d),s.manager.itemError(e),s.manager.itemEnd(e)},h=new Xf(this.manager);h.setPriority(this.priority),h.setCache(this.cache),h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(e,function(d){try{s.parse(d,o,function(f){t(f),s.manager.itemEnd(e)},c)}catch(f){c(f)}},n,c)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s;const o={},c={},h=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(h.decode(new Uint8Array(e,0,4))===o0){try{o[It.KHR_BINARY_GLTF]=new Uw(e)}catch(m){r&&r(m);return}s=JSON.parse(o[It.KHR_BINARY_GLTF].content)}else s=JSON.parse(h.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const d=new Kw(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});d.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){const m=this.pluginCallbacks[f](d);m.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[m.name]=m,o[m.name]=!0}if(s.extensionsUsed)for(let f=0;f<s.extensionsUsed.length;++f){const m=s.extensionsUsed[f],_=s.extensionsRequired||[];switch(m){case It.KHR_MATERIALS_UNLIT:o[m]=new yw;break;case It.KHR_DRACO_MESH_COMPRESSION:o[m]=new Ow(s,this.dracoLoader);break;case It.KHR_TEXTURE_TRANSFORM:o[m]=new kw;break;case It.KHR_MESH_QUANTIZATION:o[m]=new Bw;break;default:_.indexOf(m)>=0&&c[m]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+m+'".')}}d.setExtensions(o),d.setPlugins(c),d.parse(n,r)}parseAsync(e,t){const n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}}function gw(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function en(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const It={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class vw{constructor(e){this.parser=e,this.name=It.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let r=t.cache.get(n);if(r)return r;const s=t.json,h=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let d;const f=new vt(16777215);h.color!==void 0&&f.setRGB(h.color[0],h.color[1],h.color[2],$n);const m=h.range!==void 0?h.range:0;switch(h.type){case"directional":d=new Cc(f),d.target.position.set(0,0,-1),d.add(d.target);break;case"point":d=new Ob(f),d.distance=m;break;case"spot":d=new Fb(f),d.distance=m,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,d.angle=h.spot.outerConeAngle,d.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,d.target.position.set(0,0,-1),d.add(d.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}return d.position.set(0,0,0),xi(d,h),h.intensity!==void 0&&(d.intensity=h.intensity),d.name=t.createUniqueName(h.name||"light_"+e),r=Promise.resolve(d),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],c=(s.extensions&&s.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(h){return n._getNodeRef(t.cache,c,h)})}}class yw{constructor(){this.name=It.KHR_MATERIALS_UNLIT}getMaterialType(){return cr}extendParams(e,t,n){const r=[];e.color=new vt(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],$n),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,hn))}return Promise.all(r)}}class bw{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class xw{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return en(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new bt(s,s)}return Promise.all(r)}}class Sw{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return en(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}}class Mw{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_DISPERSION}getMaterialType(e){return en(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class Ew{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return en(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}}class ww{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_SHEEN}getMaterialType(e){return en(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];if(t.sheenColor=new vt(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],$n)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,hn)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}}class Tw{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return en(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}}class Aw{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_VOLUME}getMaterialType(e){return en(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const s=n.attenuationColor||[1,1,1];return t.attenuationColor=new vt().setRGB(s[0],s[1],s[2],$n),Promise.all(r)}}class Rw{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_IOR}getMaterialType(e){return en(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class Cw{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_SPECULAR}getMaterialType(e){return en(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const s=n.specularColorFactor||[1,1,1];return t.specularColor=new vt().setRGB(s[0],s[1],s[2],$n),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,hn)),Promise.all(r)}}class Pw{constructor(e){this.parser=e,this.name=It.EXT_MATERIALS_BUMP}getMaterialType(e){return en(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}}class Lw{constructor(e){this.parser=e,this.name=It.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return en(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}}class Iw{constructor(e){this.parser=e,this.name=It.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;const s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}}class Dw{constructor(e){this.parser=e,this.name=It.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],c=r.images[o.source];let h=n.textureLoader;if(c.uri){const d=n.options.manager.getHandler(c.uri);d!==null&&(h=d)}return n.loadTextureImage(e,o.source,h)}}class Nw{constructor(e){this.parser=e,this.name=It.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],c=r.images[o.source];let h=n.textureLoader;if(c.uri){const d=n.options.manager.getHandler(c.uri);d!==null&&(h=d)}return n.loadTextureImage(e,o.source,h)}}class Hd{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(c){const h=r.byteOffset||0,d=r.byteLength||0,f=r.count,m=r.byteStride,_=new Uint8Array(c,h,d);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(f,m,_,r.mode,r.filter).then(function(v){return v.buffer}):o.ready.then(function(){const v=new ArrayBuffer(f*m);return o.decodeGltfBuffer(new Uint8Array(v),f,m,_,r.mode,r.filter),v})})}else return null}}class Fw{constructor(e){this.name=It.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const r=t.meshes[n.mesh];for(const d of r.primitives)if(d.mode!==ei.TRIANGLES&&d.mode!==ei.TRIANGLE_STRIP&&d.mode!==ei.TRIANGLE_FAN&&d.mode!==void 0)return null;const o=n.extensions[this.name].attributes,c=[],h={};for(const d in o)c.push(this.parser.getDependency("accessor",o[d]).then(f=>(h[d]=f,h[d])));return c.length<1?null:(c.push(this.parser.createNodeMesh(e)),Promise.all(c).then(d=>{const f=d.pop(),m=f.isGroup?f.children:[f],_=d[0].count,v=[];for(const x of m){const w=new Et,g=new K,b=new zt,I=new K(1,1,1),F=new rb(x.geometry,x.material,_);for(let U=0;U<_;U++)h.TRANSLATION&&g.fromBufferAttribute(h.TRANSLATION,U),h.ROTATION&&b.fromBufferAttribute(h.ROTATION,U),h.SCALE&&I.fromBufferAttribute(h.SCALE,U),F.setMatrixAt(U,w.compose(g,b,I));let D=null;for(const U in h)if(U==="_COLOR_0"){const A=h[U];F.instanceColor=new wo(A.array,A.itemSize,A.normalized)}else if(U!=="TRANSLATION"&&U!=="ROTATION"&&U!=="SCALE"){if(D===null){const M=F.geometry;D=new kn,D.name=M.name;for(const C in M.attributes)D.setAttribute(C,M.attributes[C]);for(const C in M.morphAttributes)D.morphAttributes[C]=M.morphAttributes[C];M.index!==null&&D.setIndex(M.index),D.morphTargetsRelative=M.morphTargetsRelative;for(const C of M.groups)D.addGroup(C.start,C.count,C.materialIndex);M.boundingBox!==null&&(D.boundingBox=M.boundingBox.clone()),M.boundingSphere!==null&&(D.boundingSphere=M.boundingSphere.clone()),D.drawRange.start=M.drawRange.start,D.drawRange.count=M.drawRange.count,D.userData=Object.assign({},M.userData),F.geometry=D}const A=h[U];D.setAttribute(U,new wo(A.array,A.itemSize,A.normalized))}Qt.prototype.copy.call(F,x),this.parser.assignFinalMaterial(F),v.push(F)}return f.isGroup?(f.clear(),f.add(...v),f):v[0]}))}}const o0="glTF",Vs=12,Gd={JSON:1313821514,BIN:5130562};class Uw{constructor(e){this.name=It.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Vs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==o0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-Vs,s=new DataView(e,Vs);let o=0;for(;o<r;){const c=s.getUint32(o,!0);o+=4;const h=s.getUint32(o,!0);if(o+=4,h===Gd.JSON){const d=new Uint8Array(e,Vs+o,c);this.content=n.decode(d)}else if(h===Gd.BIN){const d=Vs+o;this.body=e.slice(d,d+c)}o+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Ow{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=It.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,c={},h={},d={};for(const f in o){const m=Dc[f]||f.toLowerCase();c[m]=o[f]}for(const f in e.attributes){const m=Dc[f]||f.toLowerCase();if(o[f]!==void 0){const _=n.accessors[e.attributes[f]],v=cs[_.componentType];d[m]=v.name,h[m]=_.normalized===!0}}return t.getDependency("bufferView",s).then(function(f){return new Promise(function(m,_){r.decodeDracoFile(f,function(v){for(const x in v.attributes){const w=v.attributes[x],g=h[x];g!==void 0&&(w.normalized=g)}m(v)},c,d,$n,_)})})}}class kw{constructor(){this.name=It.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class Bw{constructor(){this.name=It.KHR_MESH_QUANTIZATION}}class l0 extends ys{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=c*2,d=c*3,f=r-t,m=(n-t)/f,_=m*m,v=_*m,x=e*d,w=x-d,g=-2*v+3*_,b=v-_,I=1-g,F=b-_+m;for(let D=0;D!==c;D++){const U=o[w+D+c],A=o[w+D+h]*f,M=o[x+D+c],C=o[x+D]*f;s[D]=I*U+F*A+g*M+b*C}return s}}const zw=new zt;class Hw extends l0{interpolate_(e,t,n,r){const s=super.interpolate_(e,t,n,r);return zw.fromArray(s).normalize().toArray(s),s}}const ei={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},cs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vd={9728:dn,9729:Mn,9984:gf,9985:lo,9986:js,9987:wi},Wd={33071:Ei,33648:yo,10497:hs},Dl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Dc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ir={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Gw={CUBICSPLINE:void 0,LINEAR:sa,STEP:ra},Nl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Vw(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ls({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ur})),i.DefaultMaterial}function Ir(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function xi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ww(i,e,t){let n=!1,r=!1,s=!1;for(let d=0,f=e.length;d<f;d++){const m=e[d];if(m.POSITION!==void 0&&(n=!0),m.NORMAL!==void 0&&(r=!0),m.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);const o=[],c=[],h=[];for(let d=0,f=e.length;d<f;d++){const m=e[d];if(n){const _=m.POSITION!==void 0?t.getDependency("accessor",m.POSITION):i.attributes.position;o.push(_)}if(r){const _=m.NORMAL!==void 0?t.getDependency("accessor",m.NORMAL):i.attributes.normal;c.push(_)}if(s){const _=m.COLOR_0!==void 0?t.getDependency("accessor",m.COLOR_0):i.attributes.color;h.push(_)}}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(h)]).then(function(d){const f=d[0],m=d[1],_=d[2];return n&&(i.morphAttributes.position=f),r&&(i.morphAttributes.normal=m),s&&(i.morphAttributes.color=_),i.morphTargetsRelative=!0,i})}function Xw(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function jw(i){let e;const t=i.extensions&&i.extensions[It.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Fl(t.attributes):e=i.indices+":"+Fl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Fl(i.targets[n]);return e}function Fl(i){let e="";const t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Nc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function qw(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Yw=new Et;class Kw{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new gw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const c=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(c)===!0;const h=c.match(/Version\/(\d+)/);r=n&&h?parseInt(h[1],10):-1,s=c.indexOf("Firefox")>-1,o=s?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?(this.textureLoader=new Ib(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Bb(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xf(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const c={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return Ir(s,c,r),xi(c,r),Promise.all(n._invokeAll(function(h){return h.afterRoot&&h.afterRoot(c)})).then(function(){for(const h of c.scenes)h.updateMatrixWorld();e(c)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){const o=t[r].joints;for(let c=0,h=o.length;c<h;c++)e[o[c]].isBone=!0}for(let r=0,s=e.length;r<s;r++){const o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const r=n.clone(),s=(o,c)=>{const h=this.associations.get(o);h!=null&&this.associations.set(c,h);for(const[d,f]of o.children.entries())s(f,c.children[d])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const r=e(t[n]);if(r)return r}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let r=0;r<t.length;r++){const s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[It.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(s,o){n.load(ea.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){const t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){const o=Dl[r.type],c=cs[r.componentType],h=r.normalized===!0,d=new c(r.count*o);return Promise.resolve(new ni(d,o,h))}const s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){const c=o[0],h=Dl[r.type],d=cs[r.componentType],f=d.BYTES_PER_ELEMENT,m=f*h,_=r.byteOffset||0,v=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,x=r.normalized===!0;let w,g;if(v&&v!==m){const b=Math.floor(_/v),I="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+b+":"+r.count;let F=t.cache.get(I);F||(w=new d(c,b*v,r.count*v/f),F=new Ky(w,v/f),t.cache.add(I,F)),g=new tu(F,h,_%v/f,x)}else c===null?w=new d(r.count*h):w=new d(c,_,r.count*h),g=new ni(w,h,x);if(r.sparse!==void 0){const b=Dl.SCALAR,I=cs[r.sparse.indices.componentType],F=r.sparse.indices.byteOffset||0,D=r.sparse.values.byteOffset||0,U=new I(o[1],F,r.sparse.count*b),A=new d(o[2],D,r.sparse.count*h);c!==null&&(g=new ni(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let M=0,C=U.length;M<C;M++){const H=U[M];if(g.setX(H,A[M*h]),h>=2&&g.setY(H,A[M*h+1]),h>=3&&g.setZ(H,A[M*h+2]),h>=4&&g.setW(H,A[M*h+3]),h>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=x}return g})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s];let c=this.textureLoader;if(o.uri){const h=n.manager.getHandler(o.uri);h!==null&&(c=h)}return this.loadTextureImage(e,s,c)}loadTextureImage(e,t,n){const r=this,s=this.json,o=s.textures[e],c=s.images[t],h=(c.uri||c.bufferView)+":"+o.sampler;if(this.textureCache[h])return this.textureCache[h];const d=this.loadImageSource(t,n).then(function(f){f.flipY=!1,f.name=o.name||c.name||"",f.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(f.name=c.uri);const _=(s.samplers||{})[o.sampler]||{};return f.magFilter=Vd[_.magFilter]||Mn,f.minFilter=Vd[_.minFilter]||wi,f.wrapS=Wd[_.wrapS]||hs,f.wrapT=Wd[_.wrapT]||hs,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==dn&&f.minFilter!==Mn,r.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[h]=d,d}loadImageSource(e,t){const n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(_=>_.clone());const o=r.images[e],c=self.URL||self.webkitURL;let h=o.uri||"",d=!1,f;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)f=n.getDependency("bufferView",o.bufferView).then(function(_){return new Promise(function(v,x){t.parse(_,v,x)})});else{if(o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(_){d=!0;const v=new Blob([_],{type:o.mimeType});return h=c.createObjectURL(v),h});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");f=Promise.resolve(h).then(function(_){return new Promise(function(v,x){let w=v;t.isImageBitmapLoader===!0&&(w=function(g){const b=new vn(g);b.needsUpdate=!0,v(b)}),t.load(ea.resolveURL(_,s.path),w,void 0,x)})})}const m=f.then(function(_){return d===!0&&c.revokeObjectURL(h),xi(_,o),_.userData.mimeType=o.mimeType||qw(o.uri),_}).catch(function(_){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),_});return this.sourceCache[e]=m,m}assignTexture(e,t,n,r){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[It.KHR_TEXTURE_TRANSFORM]){const c=n.extensions!==void 0?n.extensions[It.KHR_TEXTURE_TRANSFORM]:void 0;if(c){const h=s.associations.get(o);o=s.extensions[It.KHR_TEXTURE_TRANSFORM].extendTexture(o,c),s.associations.set(o,h)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const c="PointsMaterial:"+n.uuid;let h=this.cache.get(c);h||(h=new kf,Ai.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,h.sizeAttenuation=!1,this.cache.add(c,h)),n=h}else if(e.isLine){const c="LineBasicMaterial:"+n.uuid;let h=this.cache.get(c);h||(h=new Of,Ai.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,this.cache.add(c,h)),n=h}if(r||s||o){let c="ClonedMaterial:"+n.uuid+":";r&&(c+="derivative-tangents:"),s&&(c+="vertex-colors:"),o&&(c+="flat-shading:");let h=this.cache.get(c);h||(h=n.clone(),s&&(h.vertexColors=!0),o&&(h.flatShading=!0),r&&(h.normalScale&&(h.normalScale.y*=-1),h.clearcoatNormalScale&&(h.clearcoatNormalScale.y*=-1)),this.cache.add(c,h),this.associations.set(h,this.associations.get(n))),n=h}e.material=n}getMaterialType(){return ls}loadMaterial(e){const t=this,n=this.json,r=this.extensions,s=n.materials[e];let o;const c={},h=s.extensions||{},d=[];if(h[It.KHR_MATERIALS_UNLIT]){const m=r[It.KHR_MATERIALS_UNLIT];o=m.getMaterialType(),d.push(m.extendParams(c,s,t))}else{const m=s.pbrMetallicRoughness||{};if(c.color=new vt(1,1,1),c.opacity=1,Array.isArray(m.baseColorFactor)){const _=m.baseColorFactor;c.color.setRGB(_[0],_[1],_[2],$n),c.opacity=_[3]}m.baseColorTexture!==void 0&&d.push(t.assignTexture(c,"map",m.baseColorTexture,hn)),c.metalness=m.metallicFactor!==void 0?m.metallicFactor:1,c.roughness=m.roughnessFactor!==void 0?m.roughnessFactor:1,m.metallicRoughnessTexture!==void 0&&(d.push(t.assignTexture(c,"metalnessMap",m.metallicRoughnessTexture)),d.push(t.assignTexture(c,"roughnessMap",m.metallicRoughnessTexture))),o=this._invokeOne(function(_){return _.getMaterialType&&_.getMaterialType(e)}),d.push(Promise.all(this._invokeAll(function(_){return _.extendMaterialParams&&_.extendMaterialParams(e,c)})))}s.doubleSided===!0&&(c.side=Vn);const f=s.alphaMode||Nl.OPAQUE;if(f===Nl.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,f===Nl.MASK&&(c.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==cr&&(d.push(t.assignTexture(c,"normalMap",s.normalTexture)),c.normalScale=new bt(1,1),s.normalTexture.scale!==void 0)){const m=s.normalTexture.scale;c.normalScale.set(m,m)}if(s.occlusionTexture!==void 0&&o!==cr&&(d.push(t.assignTexture(c,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==cr){const m=s.emissiveFactor;c.emissive=new vt().setRGB(m[0],m[1],m[2],$n)}return s.emissiveTexture!==void 0&&o!==cr&&d.push(t.assignTexture(c,"emissiveMap",s.emissiveTexture,hn)),Promise.all(d).then(function(){const m=new o(c);return s.name&&(m.name=s.name),xi(m,s),t.associations.set(m,{materials:e}),s.extensions&&Ir(r,m,s),m})}createUniqueName(e){const t=Xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,r=this.primitiveCache;function s(c){return n[It.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(h){return Xd(h,c,t)})}const o=[];for(let c=0,h=e.length;c<h;c++){const d=e[c],f=jw(d),m=r[f];if(m)o.push(m.promise);else{let _;d.extensions&&d.extensions[It.KHR_DRACO_MESH_COMPRESSION]?_=s(d):_=Xd(new kn,d,t),d.mode===ei.TRIANGLE_STRIP?_=_.then(v=>zd(v,Ef)):d.mode===ei.TRIANGLE_FAN&&(_=_.then(v=>zd(v,Tc))),r[f]={primitive:d,promise:_},o.push(_)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,c=[];for(let h=0,d=o.length;h<d;h++){const f=o[h].material===void 0?Vw(this.cache):this.getDependency("material",o[h].material);c.push(f)}return c.push(t.loadGeometries(o)),Promise.all(c).then(async function(h){const d=h.slice(0,h.length-1),f=h[h.length-1],m=[];for(let v=0,x=f.length;v<x;v++){const w=f[v],g=o[v];let b;const I=d[v];if(g.mode===ei.TRIANGLES||g.mode===ei.TRIANGLE_STRIP||g.mode===ei.TRIANGLE_FAN||g.mode===void 0){const F=s.isSkinnedMesh===!0,D=w.hasAttribute("skinIndex")&&w.hasAttribute("skinWeight");F&&D===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),b=F&&D?new tb(w,I):new Zn(w,I),b.isSkinnedMesh===!0&&b.normalizeSkinWeights()}else if(g.mode===ei.LINES)b=new ab(w,I);else if(g.mode===ei.LINE_STRIP)b=new su(w,I);else if(g.mode===ei.LINE_LOOP)b=new ob(w,I);else if(g.mode===ei.POINTS)b=new lb(w,I);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(b.geometry.morphAttributes).length>0&&Xw(b,s),b.name=t.createUniqueName(s.name||"mesh_"+e),xi(b,s),g.extensions&&Ir(r,b,g),t.assignFinalMaterial(b),m.push(b)}for(let v=0,x=m.length;v<x;v++)t.associations.set(m[v],{meshes:e,primitives:v});if(m.length===1)return s.extensions&&Ir(r,m[0],s),m[0];const _=new hi;s.extensions&&Ir(r,_,s),t.associations.set(_,{meshes:e});for(let v=0,x=m.length;v<x;v++)_.add(m[v]);return _})}loadCamera(e){let t;const n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Dn(Eo.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new fa(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),xi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){const s=r.pop(),o=r,c=[],h=[];for(let d=0,f=o.length;d<f;d++){const m=o[d];if(m){c.push(m);const _=new Et;s!==null&&_.fromArray(s.array,d*16),h.push(_)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[d])}return new iu(c,h)})}loadAnimation(e){const t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],c=[],h=[],d=[],f=[];for(let m=0,_=r.channels.length;m<_;m++){const v=r.channels[m],x=r.samplers[v.sampler],w=v.target,g=w.node,b=r.parameters!==void 0?r.parameters[x.input]:x.input,I=r.parameters!==void 0?r.parameters[x.output]:x.output;w.node!==void 0&&(o.push(this.getDependency("node",g)),c.push(this.getDependency("accessor",b)),h.push(this.getDependency("accessor",I)),d.push(x),f.push(w))}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(h),Promise.all(d),Promise.all(f)]).then(function(m){const _=m[0],v=m[1],x=m[2],w=m[3],g=m[4],b=[];for(let F=0,D=_.length;F<D;F++){const U=_[F],A=v[F],M=x[F],C=w[F],H=g[F];if(U===void 0)continue;U.updateMatrix&&U.updateMatrix();const N=n._createAnimationTracks(U,A,M,C,H);if(N)for(let q=0;q<N.length;q++)b.push(N[q])}const I=new wb(s,void 0,b);return xi(I,r),I})}createNodeMesh(e){const t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(c){if(c.isMesh)for(let h=0,d=r.weights.length;h<d;h++)c.morphTargetInfluences[h]=r.weights[h]}),o})}loadNode(e){const t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],c=r.children||[];for(let d=0,f=c.length;d<f;d++)o.push(n.getDependency("node",c[d]));const h=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),h]).then(function(d){const f=d[0],m=d[1],_=d[2];_!==null&&f.traverse(function(v){v.isSkinnedMesh&&v.bind(_,Yw)});for(let v=0,x=m.length;v<x;v++)f.add(m[v]);if(f.userData.pivot!==void 0&&m.length>0){const v=f.userData.pivot,x=m[0];f.pivot=new K().fromArray(v),f.position.x-=v[0],f.position.y-=v[1],f.position.z-=v[2],x.position.set(0,0,0),delete f.userData.pivot}return f})}_loadNodeShallow(e){const t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",c=[],h=r._invokeOne(function(d){return d.createNodeMesh&&d.createNodeMesh(e)});return h&&c.push(h),s.camera!==void 0&&c.push(r.getDependency("camera",s.camera).then(function(d){return r._getNodeRef(r.cameraCache,s.camera,d)})),r._invokeAll(function(d){return d.createNodeAttachment&&d.createNodeAttachment(e)}).forEach(function(d){c.push(d)}),this.nodeCache[e]=Promise.all(c).then(function(d){let f;if(s.isBone===!0?f=new Uf:d.length>1?f=new hi:d.length===1?f=d[0]:f=new Qt,f!==d[0])for(let m=0,_=d.length;m<_;m++)f.add(d[m]);if(s.name&&(f.userData.name=s.name,f.name=o),xi(f,s),s.extensions&&Ir(n,f,s),s.matrix!==void 0){const m=new Et;m.fromArray(s.matrix),f.applyMatrix4(m)}else s.translation!==void 0&&f.position.fromArray(s.translation),s.rotation!==void 0&&f.quaternion.fromArray(s.rotation),s.scale!==void 0&&f.scale.fromArray(s.scale);if(!r.associations.has(f))r.associations.set(f,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){const m=r.associations.get(f);r.associations.set(f,{...m})}return r.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],r=this,s=new hi;n.name&&(s.name=r.createUniqueName(n.name)),xi(s,n),n.extensions&&Ir(t,s,n);const o=n.nodes||[],c=[];for(let h=0,d=o.length;h<d;h++)c.push(r.getDependency("node",o[h]));return Promise.all(c).then(function(h){for(let f=0,m=h.length;f<m;f++){const _=h[f];_.parent!==null?s.add(mw(_)):s.add(_)}const d=f=>{const m=new Map;for(const[_,v]of r.associations)(_ instanceof Ai||_ instanceof vn)&&m.set(_,v);return f.traverse(_=>{const v=r.associations.get(_);v!=null&&m.set(_,v)}),m};return r.associations=d(s),s})}_createAnimationTracks(e,t,n,r,s){const o=[],c=e.name?e.name:e.uuid,h=[];function d(v){v.morphTargetInfluences&&h.push(v.name?v.name:v.uuid)}ir[s.path]===ir.weights?(d(e),e.isGroup&&e.children.forEach(d)):h.push(c);let f;switch(ir[s.path]){case ir.weights:f=ca;break;case ir.rotation:f=ua;break;case ir.translation:case ir.scale:f=Ro;break;default:n.itemSize===1?f=ca:f=Ro;break}const m=r.interpolation!==void 0?Gw[r.interpolation]:sa,_=this._getArrayFromAccessor(n);for(let v=0,x=h.length;v<x;v++){const w=new f(h[v]+"."+ir[s.path],t.array,_,m);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(w),o.push(w)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Nc(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const r=this instanceof ua?Hw:l0;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function $w(i,e,t){const n=e.attributes,r=new Li;if(n.POSITION!==void 0){const c=t.json.accessors[n.POSITION],h=c.min,d=c.max;if(h!==void 0&&d!==void 0){if(r.set(new K(h[0],h[1],h[2]),new K(d[0],d[1],d[2])),c.normalized){const f=Nc(cs[c.componentType]);r.min.multiplyScalar(f),r.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const c=new K,h=new K;for(let d=0,f=s.length;d<f;d++){const m=s[d];if(m.POSITION!==void 0){const _=t.json.accessors[m.POSITION],v=_.min,x=_.max;if(v!==void 0&&x!==void 0){if(h.setX(Math.max(Math.abs(v[0]),Math.abs(x[0]))),h.setY(Math.max(Math.abs(v[1]),Math.abs(x[1]))),h.setZ(Math.max(Math.abs(v[2]),Math.abs(x[2]))),_.normalized){const w=Nc(cs[_.componentType]);h.multiplyScalar(w)}c.max(h)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(c)}i.boundingBox=r;const o=new Ii;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function Xd(i,e,t){const n=e.attributes,r=[];function s(o,c){return t.getDependency("accessor",o).then(function(h){i.setAttribute(c,h)})}for(const o in n){const c=Dc[o]||o.toLowerCase();c in i.attributes||r.push(s(n[o],c))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(c){i.setIndex(c)});r.push(o)}return Nt.workingColorSpace!==$n&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Nt.workingColorSpace}" not supported.`),xi(i,e),$w(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?Ww(i,e.targets,t):i})}const Zw={"king-male":new URL(""+new URL("king-crab-male-BzdrI0C9.glb",import.meta.url).href,import.meta.url).href,"king-female":new URL(""+new URL("king-crab-female-B-M8NXjn.glb",import.meta.url).href,import.meta.url).href,"snow-male":new URL(""+new URL("snow-crab-male-CbLVdW4o.glb",import.meta.url).href,import.meta.url).href,"snow-female":new URL(""+new URL("snow-crab-female-DI9UXbWO.glb",import.meta.url).href,import.meta.url).href},Ul=["gauge","top","bottom"],Ws=.36,jd=new Et().set(0,0,-1,0,-1,0,0,0,0,1,0,0,0,0,0,1),Jw=new gs(2,2,2),qd=new lu(1,24,14),Qw=new ou(1,1,2,32).rotateX(Math.PI/2);function _o(i,e,t,n){const r=n*3,s=n*9;i.matrix.set(t[s],t[s+1],t[s+2],e[r],t[s+3],t[s+4],t[s+5],e[r+1],t[s+6],t[s+7],t[s+8],e[r+2],0,0,0,1),i.matrixWorldNeedsUpdate=!0}function eT(i,e){const t=i.geom_type[e],[n,r,s]=i.geom_size.slice(3*e,3*e+3);switch(t){case 0:return[new vs(2*(n||15),2*(r||15)),[1,1,1]];case 2:return[qd,[n,n,n]];case 3:return[new au(n,2*r,4,16).rotateX(Math.PI/2),[1,1,1]];case 4:return[qd,[n,r,s]];case 5:return[Qw,[n,n,r]];case 6:return[Jw,[n,r,s]];case 7:{const o=i.geom_dataid[e],c=i.mesh_vertadr[o],h=i.mesh_vertnum[o],d=i.mesh_faceadr[o],f=i.mesh_facenum[o],m=new kn;return m.setAttribute("position",new rn(i.mesh_vert.slice(c*3,(c+h)*3),3)),m.setIndex(Array.from(i.mesh_face.slice(d*3,(d+f)*3))),m.computeVertexNormals(),[m,[1,1,1]]}default:return null}}function tT(i,e,t,n,r=!1){const s=i.mj_name2id(e,7,n);if(s<0)throw Error("MJCF missing camera "+n);const o=Math.tan(Eo.degToRad(e.cam_fovy[s]/2))*.75,c=r?new fa(-.45*o*16/9,.45*o*16/9,.45*o,-.45*o,.005,12):new Dn(Eo.radToDeg(2*Math.atan(o)),16/9,.005,12);return c.matrixAutoUpdate=!1,_o(c,t.cam_xpos,t.cam_xmat,s),c.updateMatrixWorld(!0),c.updateProjectionMatrix(),c}function nT(i,e,t){const n=document.createElement("canvas");n.width=e,n.height=t;const r=n.getContext("2d"),s=r.createImageData(e,t);for(let o=0;o<t;o++)s.data.set(i.subarray((t-1-o)*e*4,(t-o)*e*4),o*e*4);return r.putImageData(s,0,0),{canvas:n,frame:s}}async function iT(i,e,t,n){const r=new W2({canvas:i,antialias:!0,powerPreference:"high-performance"});r.setPixelRatio(Math.min(devicePixelRatio,2)),r.shadowMap.enabled=!0,r.shadowMap.type=$s,r.toneMapping=Vc,r.toneMappingExposure=1.16;const s=new Xy,o=new vt(14805478);s.background=o;const c=new hi;s.add(c);const h=new Db(16449535,12762029,2.15),d=new Cc(16772573,2.7);d.position.set(-2,-3,5),d.shadow.mapSize.set(2048,2048),Object.assign(d.shadow.camera,{left:-2,right:2,top:1.8,bottom:-1.8,near:.05,far:10}),d.shadow.normalBias=.0015,d.shadow.bias=-15e-5,d.castShadow=!0;const f=new Cc(13758207,1.1);f.position.set(2,2,2),s.add(h,d,f);const m=new Zn(new vs(20,20),new ls({color:1925241,roughness:.32,metalness:.18,transparent:!0,opacity:.86,side:Vn}));m.position.set(0,0,-1.25),m.receiveShadow=!0,c.add(m);const _=[],v=[],x=[],w=[],g=new Map,b=new Set,I=async pe=>{let me;for(let Me=0;Me<4;Me++)try{return(await new _w().loadAsync(Me?`${pe}?retry=${Me}`:pe)).scene}catch(Ke){me=Ke}throw me},F={};for(const[pe,me]of Object.entries(Zw))F[pe]=await I(me);for(const pe of["snow-male","snow-female"])F[pe].traverse(me=>{if(!me.isMesh)return;const Me=me.geometry?.hasAttribute?.("color");me.material=new ls({color:Me?16777215:10246707,vertexColors:!!Me,roughness:.66,metalness:.03}),me.castShadow=me.receiveShadow=!0});const D=[{key:"king-male",kind:"king",sex:"male"},{key:"king-female",kind:"king",sex:"female"},{key:"snow-male",kind:"snow",sex:"male"},{key:"snow-female",kind:"snow",sex:"female"}];for(let pe=1;pe<t.nbody;pe++){const me=e.mj_id2name(t,1,pe);if(!/^crab\d+$/.test(me))continue;b.add(pe);const Me=new hi;Me.matrixAutoUpdate=!1;for(const Ke of D){const $e=F[Ke.key].clone(!0);$e.quaternion.setFromRotationMatrix(jd),$e.scale.setScalar(Ws),$e.visible=!1,$e.traverse(Re=>{Re.isMesh&&(Re.castShadow=!0,Re.receiveShadow=!0)}),$e.userData.kind=Ke.kind,$e.userData.sex=Ke.sex,$e.userData.base=Ws,Me.add($e)}s.add(Me),v.push([pe,Me])}const U=new hi;U.name="waiting_crabs";for(let pe=0;pe<5;pe++)for(let me=0;me<8;me++){const Me=(pe+me)%2?"king-female":"king-male",Ke=F[Me].clone(!0);Ke.quaternion.setFromRotationMatrix(jd),Ke.quaternion.premultiply(new zt().setFromAxisAngle(new K(0,0,1),me*.7+pe*1.1)),Ke.scale.setScalar(Ws),Ke.position.set(-1.5+(me-3.5)*.1,(pe-2)*.16,.57),Ke.traverse($e=>{$e.isMesh&&($e.castShadow=!0,$e.receiveShadow=!0)}),U.add(Ke)}c.add(U);for(let pe=0;pe<t.ngeom;pe++){if(b.has(t.geom_bodyid[pe])||t.geom_group[pe]===4)continue;const me=t.geom_matid[pe],Me=me<0?t.geom_rgba:t.mat_rgba,Ke=4*(me<0?pe:me),[$e,Re,Ee,ut]=Me.slice(Ke,Ke+4);if(ut<.015)continue;const xt=e.mj_id2name(t,5,pe)||"",ot=[$e,Re,Ee,ut].join(",");g.has(ot)||g.set(ot,new ls({color:new vt().setRGB($e,Re,Ee,hn),roughness:ut<1?.21:.55,metalness:ut<1?.04:.22,transparent:ut<1,opacity:ut,depthWrite:ut>=1,side:Vn}));const pt=eT(t,pe);if(!pt)continue;const[V,at]=pt,Je=new Zn(V,g.get(ot));Je.scale.set(...at),Je.castShadow=ut>.98&&t.geom_type[pe]!==0,Je.receiveShadow=!0;const yt=new hi;yt.matrixAutoUpdate=!1,yt.add(Je),c.add(yt),_.push([pe,yt]),ut<1&&w.push([pe,yt]),/lens|camera|cam_(top|oblique|bottom)|housing/i.test(xt)&&x.push(yt)}const A=new fa(-1,1,1,-1,.01,45);A.up.set(0,0,1);const M=new nw(A,i);M.enablePan=!0,M.maxPolarAngle=Math.PI*.49,M.minZoom=.55,M.maxZoom=6;const C=Object.fromEntries(Ul.map(pe=>[pe,tT(e,t,n,pe,pe==="gauge")])),H=new cr({color:16777215,side:Vn,toneMapped:!1}),N=new cr({color:0,side:Vn,toneMapped:!1}),q={overview:{target:[.55,0,.72],offset:[1.25,-3.7,2.6],width:6.2,height:1.75},fork:{target:[-.68,0,.69],offset:[.65,-2.9,1.9],width:1.05,height:.9},optical:{target:[-.12,0,.66],offset:[1.15,-3,1.9],width:.95,height:.97},frame:{target:[-.28,.08,.72],offset:[.95,-2.8,.35],width:1.95,height:1.45},buffer:{target:[.24,.26,.66],offset:[1.1,-3.5,2.6],width:1.95,height:1.15}};let Y=null;const ie=Object.fromEntries(["wrist1","wrist2","wrist3"].map(pe=>[pe,{id:e.mj_name2id(t,7,pe),cam:new Dn(72,16/9,.004,12)}]));function B(pe){const{cam:me,id:Me}=ie[pe];return me.matrixAutoUpdate=!1,_o(me,n.cam_xpos,n.cam_xmat,Me),me.updateMatrixWorld(!0),me}let ne="overview",oe=new Map;function re(pe=!1){const{width:me,height:Me}=i.getBoundingClientRect();if(!me||!Me)return;const Ke=r.getPixelRatio();if(!pe&&Math.abs(i.width-me*Ke)<2&&Math.abs(i.height-Me*Ke)<2)return;r.setSize(me,Me,!1);const $e=q[ne],Re=me/Me,Ee=Math.max($e.height,$e.width/Re);Object.assign(A,{left:-Ee*Re/2,right:Ee*Re/2,top:Ee/2,bottom:-Ee/2}),A.updateProjectionMatrix()}function Se(pe){Y=ie[pe]?pe:null;const me=q[pe];me&&(ne=pe,A.zoom=1,M.target.set(...me.target),A.position.copy(M.target).add(new K(...me.offset)),A.lookAt(M.target),M.update(),re(!0))}function ce(){const pe=n.geom_xpos,me=n.geom_xmat,Me=n.xpos,Ke=n.xmat;for(const[$e,Re]of _)_o(Re,pe,me,$e);for(const[$e,Re]of v){_o(Re,Me,Ke,$e);const Ee=Me[3*$e],ut=Me[3*$e+1],xt=Me[3*$e+2],ot=Math.abs(Ee)<2.55&&Math.abs(ut)<1.9,pt=ut<-1.7&&ut>-2.8&&Math.abs(Ee)<2.4;Re.visible=ot&&xt>.02&&xt<1.3||pt&&xt>-1.8&&xt<1.3}s.updateMatrixWorld(!0)}function de(){re(),ce();const pe=Y?B(Y):A;Y&&(pe.aspect=i.clientWidth/i.clientHeight,pe.updateProjectionMatrix()),r.render(s,pe)}function ve(pe,me,Me){const Ke=me+"x"+Me;if(!oe.has(Ke)){const Ee=new di(me,Me);Ee.texture.colorSpace=hn,oe.set(Ke,Ee)}const $e=oe.get(Ke),Re=new Uint8Array(me*Me*4);r.setRenderTarget($e);try{r.render(s,pe),r.readRenderTargetPixels($e,0,0,me,Me,Re)}finally{r.setRenderTarget(null)}return nT(Re,me,Me)}function Ye(pe,me,Me,Ke="rgb",$e){const Re=[],Ee=s.background,ut=s.overrideMaterial;function xt(V,at){Re.push([V,V.visible]),V.visible=at}const ot=Ke==="mask",pt=!1;try{for(const V of x)xt(V,!1);if(!ot&&!pt&&pe==="gauge")for(const[V,at]of w)xt(at,!1);if(ot||pt){if(ot)xt(c,!1);else for(const[at,Je]of _)/fiducial|calibration|reference/i.test(e.mj_id2name(t,5,at)||"")||xt(Je,!1);const V=pe==="gauge"?/Carapace_solid_shell/i:/Carapace_solid_shell|Carapace_spines_and_tubercles/i;for(const[at,Je]of v)$e!=null&&at!==$e&&xt(Je,!1),Je.visible&&Je.traverse(yt=>{yt.isMesh&&ot&&!V.test(yt.name)&&xt(yt,!1)});s.background=ot?new vt(0):new vt(16777215),s.overrideMaterial=ot?H:N}return ve(C[pe],me,Me)}finally{s.background=Ee,s.overrideMaterial=ut;for(const[V,at]of Re)V.visible=at}}const rt=640,ee=360,xe=.17*.36;function ze(pe){const me=C.gauge;if(!me||!pe)return;const Me=pe.getContext("2d"),Ke=pe.width,$e=pe.height,Re=(yt,He,jt)=>{const ct=new K(yt,He,jt).project(me);return[(ct.x+1)*Ke/2,(1-ct.y)*$e/2]},Ee=Nr.beltZ+.003,ut=xe/2,xt=Nr.gaugeX-.036,ot=Nr.gaugeX+.036,pt=Re(xt,-ut,Ee),V=Re(ot,-ut,Ee),at=Re(ot,ut,Ee),Je=Re(xt,ut,Ee);Me.save(),Me.lineWidth=2.2,Me.strokeStyle="#38bdf8",Me.lineJoin="round",Me.beginPath(),Me.moveTo(pt[0],pt[1]),Me.lineTo(V[0],V[1]),Me.lineTo(at[0],at[1]),Me.lineTo(Je[0],Je[1]),Me.stroke(),Me.strokeStyle="#22c55e",Me.lineWidth=1.4,Me.setLineDash([5,4]),Me.beginPath(),Me.moveTo(V[0],V[1]),Me.lineTo(at[0],at[1]),Me.stroke(),Me.setLineDash([]),Me.fillStyle="rgba(8,18,28,.72)",Me.fillRect(pt[0]-2,pt[1]-26,176,20),Me.fillStyle="#38bdf8",Me.font='600 13px "Microsoft JhengHei", "PingFang TC", sans-serif',Me.fillText("U 形模具 開口 170 mm",pt[0]+4,pt[1]-12),Me.restore()}function et(pe,me){const Me=[];if(pe.updateMatrixWorld(!0),pe.traverse(pt=>{if(!pt.isMesh||!pt.geometry?.attributes?.position)return;const V=pt.geometry.attributes.position,at=Math.max(1,Math.floor(V.count/1200));for(let Je=0;Je<V.count;Je+=at)Me.push(new K().fromBufferAttribute(V,Je).applyMatrix4(pt.matrixWorld))}),Me.length<8)return null;let Ke=Me[0],$e=Me[0],Re=1/0,Ee=-1;for(const pt of Me){const V=pt.distanceToSquared(me);V<Re&&(Re=V,Ke=pt),V>Ee&&(Ee=V,$e=pt)}const ut=$e.clone().sub(Ke),xt=ut.lengthSq();if(xt<1e-10)return null;const ot=[[],[],[],[]];for(const pt of Me){const V=Math.min(1,Math.max(0,pt.clone().sub(Ke).dot(ut)/xt));ot[Math.min(3,Math.floor(V*4))].push(pt)}return ot.map((pt,V)=>{if(!pt.length)return Ke.clone().lerp($e,V/3);const at=new K;for(const Je of pt)at.add(Je);return at.divideScalar(pt.length)})}function le(pe){const me=v.find(([Ee])=>Ee===pe)?.[1];if(!me)return null;const Me=me.children.find(Ee=>Ee.visible);if(!Me)return null;Me.updateMatrixWorld(!0);const Ke=Me.getObjectByName("Carapace_solid_shell"),$e=new K;Ke?new Li().setFromObject(Ke).getCenter($e):me.getWorldPosition($e);const Re=[];return Me.traverse(Ee=>{if(!/^(L|R)_(walking_leg_[1-4]|cheliped_(cutter|crusher))$/.test(Ee.name))return;const ut=et(Ee,$e);ut&&Re.push(ut)}),Re.length?{center:$e,legs:Re}:null}function Le(pe,me){const Me=le(me);if(!Me||!pe)return;const Ke=C.top,$e=pe.width,Re=pe.height,Ee=pe.getContext("2d"),ut=pt=>{const V=pt.clone().project(Ke);return[(V.x+1)*$e/2,(1-V.y)*Re/2,V.z]},xt=ut(Me.center);Ee.save(),Ee.lineCap="round",Ee.lineJoin="round";for(const pt of Me.legs){const V=pt.map(ut);Ee.strokeStyle="#35d07f",Ee.lineWidth=2.2,Ee.beginPath(),Ee.moveTo(xt[0],xt[1]),Ee.lineTo(V[0][0],V[0][1]),Ee.stroke(),Ee.beginPath(),Ee.moveTo(V[0][0],V[0][1]);for(let at=1;at<V.length;at++)Ee.lineTo(V[at][0],V[at][1]);Ee.stroke();for(const[at,Je]of V)Ee.beginPath(),Ee.arc(at,Je,4.1,0,Math.PI*2),Ee.fillStyle="#22c55e",Ee.fill(),Ee.lineWidth=1.8,Ee.strokeStyle="#b91c1c",Ee.stroke()}Ee.beginPath(),Ee.arc(xt[0],xt[1],5,0,Math.PI*2),Ee.fillStyle="#16a34a",Ee.fill(),Ee.lineWidth=2,Ee.strokeStyle="#b91c1c",Ee.stroke();const ot=Me.legs.length;Ee.fillStyle="rgba(8,18,28,.72)",Ee.fillRect(8,8,232,26),Ee.fillStyle="#86efac",Ee.font='600 13px "Microsoft JhengHei", "PingFang TC", sans-serif',Ee.fillText(`腳節點辨識 · ${ot} 隻 · ${ot*4} 點`,14,26),Ee.restore()}function Ft(pe){const me=pe==="gauge"||pe==="top"?"gauge_cal_":"cal_";return Array.from({length:4},(Me,Ke)=>{const $e=me+Ke,Re=e.mj_name2id(t,6,$e);if(Re<0)throw Error("Missing calibration target "+$e);const Ee=new K().fromArray(n.site_xpos,3*Re).project(C[pe]);return[(Ee.x+1)*rt/2,(1-Ee.y)*ee/2]})}function lt({raw:pe=!1,timeMs:me=0,bodyId:Me}={}){ce();const Ke={},$e={};for(const Ee of["gauge","top","bottom"])Ke[Ee]=Ye(Ee,rt,ee,"mask",Me).frame,$e[Ee]=Ft(Ee);const Re=pe?Object.fromEntries(Ul.map(Ee=>{const ut=Ye(Ee,640,360,"rgb",Me);return Ee==="gauge"&&ze(ut.canvas),Ee==="top"&&Le(ut.canvas,Me),[Ee,ut.canvas.toDataURL("image/png")]})):null;return{timeMs:me,masks:Ke,calibration:$e,raw:Re,references:{gauge:{widthMm:61.2,heightMm:70},top:{widthMm:61.2,heightMm:70},bottom:{widthMm:20,heightMm:20}},meta:{capture:"three-webgl-from-mujoco-world-and-cameras",rawResolution:[640,360],maskResolution:[rt,ee],maskSource:"renderer mesh-ID carapace pass",fixtureScale:Ws,calibrationSource:"gauge/top (camera 1/2 at station 1) use the U-mould inner opening; bottom (camera 3 at station 2) uses the belt-edge square",bottomIllumination:"camera 3 is mounted above station 2 looking down; camera 1 looks up through the transparent belt"}}}function nt(){return ce(),Object.fromEntries(Ul.map(pe=>[pe,Ye(pe,640,360).canvas.toDataURL("image/jpeg",.84)]))}return Se("overview"),de(),{wristImage(pe){ce();const me=B(pe);return me.aspect=16/9,me.updateProjectionMatrix(),ve(me,640,360).canvas.toDataURL("image/jpeg",.72)},setSpecimen(pe,me,Me,Ke=!1){const $e=v.find(([Re])=>Re===pe)?.[1];if($e)for(const Re of $e.children){const Ee=Re.userData.kind==="snow"==!!Me&&Re.userData.sex==="female"==!!Ke;Re.visible=Ee,Ee&&Re.scale.setScalar((Re.userData.base??Ws)*me)}},consumeWaiting(pe){let me=Number.isInteger(pe)?U.children[pe]:null;if(me&&!me.visible)for(const Me of U.children)Me.visible=!0;return(!me||!me.visible)&&(me=U.children.filter(Me=>Me.visible).at(-1)??null),me&&(me.visible=!1),me?U.children.indexOf(me):-1},draw:de,setView:Se,captureFrame:lt,cameraPreviews:nt,dispose(){M.dispose();for(const pe of oe.values())pe.dispose();r.dispose()}}}const ha=50,rT=["red_king","snow","other"],Yd=["width","length"],Kd=5,sT=10,aT=["gauge","top","bottom"];function Ol(i){if(!i.length)return null;const e=[...i].sort((n,r)=>n-r),t=Math.floor(e.length/2);return e.length%2?e[t]:(e[t-1]+e[t])/2}function oT(i,e=ha,t=ha){if(!Array.isArray(i)||i.length!==4||!i.every(o=>Array.isArray(o)&&o.length===2&&o.every(Number.isFinite)))return null;const n=i.map(([o,c],h)=>{const[d,f]=i[(h+1)%4],[m,_]=i[(h+2)%4];return(d-o)*(_-f)-(f-c)*(m-d)});if(!n.every(o=>o>1e-5)&&!n.every(o=>o<-1e-5))return null;const r=[[0,0],[e,0],[e,t],[0,t]],s=i.flatMap(([o,c],h)=>{const[d,f]=r[h];return[[o,c,1,0,0,0,-o*d,-c*d,d],[0,0,0,o,c,1,-o*f,-c*f,f]]});for(let o=0;o<8;o++){let c=o;for(let d=o+1;d<8;d++)Math.abs(s[d][o])>Math.abs(s[c][o])&&(c=d);if(Math.abs(s[c][o])<1e-10)return null;[s[o],s[c]]=[s[c],s[o]];const h=s[o][o];for(let d=o;d<=8;d++)s[o][d]/=h;for(let d=0;d<8;d++){if(d===o)continue;const f=s[d][o];for(let m=o;m<=8;m++)s[d][m]-=f*s[o][m]}}return s.map(o=>o[8])}function ao(i,e,t={}){const n=i?.width,r=i?.height,s={valid:!1,error:null,widthMm:null,lengthMm:null,foregroundPixels:0,touchesImageEdge:!1,boxPx:null,resolutionPx:Number.isInteger(n)&&Number.isInteger(r)?[n,r]:null,referenceCornersPx:null};if(!Number.isInteger(n)||!Number.isInteger(r)||n<2||r<2||![n*r,n*r*4].includes(i?.data?.length))return{...s,error:"mask_unavailable"};const o=Number.isFinite(t.widthMm)?t.widthMm:ha,c=Number.isFinite(t.heightMm)?t.heightMm:ha,h=oT(e,o,c);if(!h)return{...s,error:"invalid_reference"};s.referenceCornersPx=e.map(Y=>[...Y]);const d=i.data.length/(n*r);let f=1/0,m=-1/0,_=1/0,v=-1/0,x=n,w=-1,g=r,b=-1,I=!1;const[F,D,U,A,M,C,H,N]=h;function q(Y,ie){const B=H*Y+N*ie+1;if(Math.abs(B)<1e-9){I=!0;return}const ne=(F*Y+D*ie+U)/B,oe=(A*Y+M*ie+C)/B;f=Math.min(f,ne),m=Math.max(m,ne),_=Math.min(_,oe),v=Math.max(v,oe)}for(let Y=0;Y<r;Y++){let ie=n,B=-1;for(let ne=0,oe=Y*n*d;ne<n;ne++,oe+=d)i.data[oe]<128||d===4&&i.data[oe+3]<128||(ne<ie&&(ie=ne),B=ne,s.foregroundPixels++);if(!(B<0)){g=Math.min(g,Y),b=Y,x=Math.min(x,ie),w=Math.max(w,B);for(const ne of[Y,Y+1])q(ie,ne),q(B+1,ne)}}return s.foregroundPixels?I||![f,m,_,v].every(Number.isFinite)?{...s,error:"invalid_projection"}:(s.boxPx={left:x,top:g,right:w,bottom:b},s.widthMm=m-f,s.lengthMm=v-_,s.touchesImageEdge=x===0||w===n-1||g===0||b===r-1,s.valid=!s.touchesImageEdge,s.error=s.valid?null:"shell_touches_frame_edge",s):{...s,error:"empty_shell_mask"}}function lT({timeMs:i,masks:e={},calibration:t={},references:n={}}){return{timeMs:Number.isFinite(i)?i:null,gauge:ao(e.gauge,t.gauge,n.gauge),top:ao(e.top,t.top,n.top),bottom:ao(e.bottom,t.bottom,n.bottom),oblique:ao(e.oblique,t.oblique,n.oblique)}}function cT(i){const e=t=>rT.includes(t)?t:"unknown";return{appendageCount:[8,10].includes(i.appendageCount)?i.appendageCount:null,shapeVote:e(i.shapeVote),spineVote:e(i.spineVote),sex:["male","female"].includes(i.sex)?i.sex:"unknown",quality:["clear","occluded","low_confidence"].includes(i.quality)?i.quality:"unknown"}}function uT(i,e,t,n=1){const r=i.filter(o=>o[e]?.valid).map(o=>o[e]),s=o=>Number.isFinite(o)?o*n:null;return{validFrames:r.length,medianMm:s(Ol(r.map(o=>o[t+"Mm"]))),medianWidthMm:s(Ol(r.map(o=>o.widthMm))),medianLengthMm:s(Ol(r.map(o=>o.lengthMm)))}}function hT(i,e,t,n){const r=Object.values(e).filter(d=>d!=="unknown"),s=new Set(r).size>1;let o="unknown";r.length>=2&&!s&&(o=r[0]);let c="unknown",h=null;return n.valid&&t.crossCheckUsable&&Number.isFinite(t.sizeMedianMm)&&(h=t.sizeMedianMm-n.mouldOpeningMm,Math.abs(h)<=n.boundaryMm+1e-9?c="boundary":c=h<0?"through_mould":"blocked_by_mould"),{species:{result:o,knownVotes:r.length,conflict:s},sex:{result:i.sex,source:"camera_2_ventral_flap"},size:{result:c,marginMm:h,mouldOpeningMm:n.mouldOpeningMm,source:"camera_1_shell_extent_against_u_mould_opening"}}}function dT(i,e,t,n){const r=[],s=[];n||s.push("需要 5 至 10 幀時間遞增嘅同步影像。"),t.crossCheckUsable||s.push("第一站未有足夠嘅完整背甲輪廓，未能量度殼闊。"),i.quality!=="clear"&&s.push({occluded:"操作者標記影像有遮擋。",low_confidence:"操作者標記影像信心不足。",unknown:"待操作者確認影像清晰度。"}[i.quality]),e.species.knownVotes>=2&&!e.species.conflict?e.species.result!=="red_king"&&r.push("品種不符："+(e.species.result==="snow"?"雪蟹":"其他蟹種")+"。"):(e.species.knownVotes<2&&s.push("品種有效票不足兩票，請覆核腳數、殼形同棘刺。"),e.species.conflict&&s.push("品種特徵票有衝突。")),i.sex==="unknown"?s.push("腹甲性別未確認。"):i.sex==="female"&&r.push("腹甲觀察記錄為雌性。"),e.size.result==="unknown"?s.push("請設定有效嘅 U 形模具開口同臨界公差。"):e.size.result==="boundary"?s.push("殼闊同模具開口幾乎相等，蟹卡在模具邊緣，交人工覆核。"):e.size.result==="through_mould"&&r.push("背甲窄過 U 形模具開口，可整隻落得入，尺寸不足。");const c=[...r,...s];return r.length?{decision:"reject",reasons:c,blockers:r,checks:s}:s.length?{decision:"review",reasons:c,blockers:r,checks:s}:{decision:"release",reasons:["品種、性別、尺寸全部通過。"],blockers:[],checks:[]}}function fT({id:i,frames:e=[],profile:t={},observations:n={},cameraFiles:r={},capturedAt:s,evidence:o={}}){const c=Yd.includes(t.metric)?t.metric:"width",h=Number.isFinite(t.mouldOpeningMm)?t.mouldOpeningMm:Number.isFinite(t.thresholdMm)?t.thresholdMm:null,d=Number.isFinite(t.boundaryMm)?t.boundaryMm:null,f={metric:c,mouldOpeningMm:h,boundaryMm:d,kind:"simulation_demo",mmPerModelMm:Number.isFinite(t.mmPerModelMm)&&t.mmPerModelMm>0?t.mmPerModelMm:1,valid:h!==null&&h>0&&d!==null&&d>=0&&(t.metric==null||Yd.includes(t.metric))},m=cT(n),_={appendages:m.appendageCount===8?"red_king":m.appendageCount===10?"snow":"unknown",shellShape:m.shapeVote,spineDensity:m.spineVote},v=Object.fromEntries(["gauge","top","bottom"].map(D=>[D,uT(e,D,c,f.mmPerModelMm)])),x=aT.find(D=>v[D].validFrames>0)??"gauge",w={source:"rasterized_carapace_mesh_mask",calibration:"projected_reference_plane_homography",referenceSquareMm:ha,measuredExtent:"axis_aligned_projected_shell_with_spines",widthAxis:"first_reference_edge",lengthAxis:"second_reference_edge",metric:c,sizeCamera:x,sizeFrames:v[x].validFrames,sizeMedianMm:v[x].medianMm,gauge:v.gauge,top:v.top,bottom:v.bottom,oblique:v.oblique,crossCheckUsable:v[x].validFrames>=Kd,mouldOpeningMm:f.mouldOpeningMm},g=e.length>=Kd&&e.length<=sT&&e.every((D,U)=>Number.isFinite(D.timeMs)&&(!U||D.timeMs>e[U-1].timeMs)),b=hT(m,_,w,f),{decision:I,reasons:F}=dT(m,b,w,g);return{schemaVersion:2,id:i,capturedAt:s??new Date().toISOString(),cameraFiles:r,evidence:o,mode:"B",profile:f,frameCount:e.length,frames:e,observations:m,speciesVotes:_,criteria:b,observationSource:"operator_image_annotation",confidence:{source:"operator_image_quality_assessment",quality:m.quality,calibratedProbability:null},policy:{species:"at_least_two_concordant_and_no_conflicting_votes",size:"shell_wider_than_u_mould_opening_blocks_passage",mouldOpeningStatus:"demo_value_not_calibrated_against_real_carcass_length"},measurements:w,decision:I,reasons:F,finalDecision:I==="review"?null:I,reviewEvents:[]}}function pT(i,{decision:e,operator:t,note:n="",decidedAt:r=new Date().toISOString()}){if(i.decision!=="review"||!["release","reject"].includes(e))throw new Error("Only a queued review can be released or rejected.");if(typeof t!="string"||!t.trim())throw new Error("Operator identity is required.");if(typeof r!="string"||!Number.isFinite(Date.parse(r)))throw new Error("Invalid review timestamp.");const s={decision:e,operator:t.trim(),note:String(n).trim(),decidedAt:r};if(i.finalDecision){const o=i.reviewEvents?.at(-1);if(o&&o.decision===e&&o.operator===s.operator&&o.note===s.note)return i;throw new Error("This review has already been decided.")}return{...i,finalDecision:e,reviewEvents:[...i.reviewEvents||[],s]}}const mT=i=>i==="auto"?"auto":"line",_T=i=>i==="release"?"release":"reject";function rr(){return{count:0,line:0,auto:0}}function oo(i,e){i.count++,i[e]++}function gT(i=[],e=()=>"line"){const t=new Map;for(const g of i)!g||!g.id||(g.type==="review_pass"?t.set(g.id,"pass"):g.type==="review_fail"?t.set(g.id,"fail"):g.type==="review_timeout"&&t.set(g.id,"timeout"));const r=i.filter(g=>g&&g.type==="completed").map(g=>{const b=mT(g.mode??e(g.id)),I=_T(g.outcome),F=t.get(g.id)??null;return{id:g.id,time:Number(g.time),outcome:I,mode:b,review:F}}),s=r.length,o={release:rr(),reject:rr()},c={directRelease:rr(),directReject:rr(),review:rr()},h={pass:rr(),fail:rr(),timeout:rr()};let d=0;for(const g of r)oo(o[g.outcome],g.mode),g.review?(oo(c.review,g.mode),oo(h[g.review],g.mode),d++):oo(g.outcome==="release"?c.directRelease:c.directReject,g.mode);let f=null,m=null,_=null,v=1/0,x=-1/0,w=0;for(const g of r)Number.isFinite(g.time)&&(w++,g.time<v&&(v=g.time),g.time>x&&(x=g.time));if(s>=2&&w===s){const g=x-v;g>0&&(f=g,_=g/(s-1),m=60*(s-1)/g)}return{total:s,cases:r,spanSec:f,throughputPerMin:m,avgCycleSec:_,reviewCount:d,reviewRate:s?d/s:null,destinations:o,categories:c,review:{total:d,...h}}}const De=i=>document.getElementById(i);De("plan-link").href=new URL("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMTYwIiBoZWlnaHQ9IjUxNSIgdmlld0JveD0iMCAwIDExNjAgNTE1IiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idGl0bGUgZGVzYyI+Cjx0aXRsZSBpZD0idGl0bGUiPue0heW4neeOi+ifueWIhumBuOe3mjwvdGl0bGU+PGRlc2MgaWQ9ImRlc2MiPumAj+aYjuS4u+W4tuW+nuW3puWQkeWPs++8jOmghuW6j+e2k+mBjue/u+i9ieOAgeS4iemPoemgreWPilNPLTEwMSDmkKzntLDon7njgILkurrlt6XopobmoLjljYDlnKjkuLvluLbkuIrmlrnvvIzmlL7mtYHlia/luLblnKjkuIvmlrnjgII8L2Rlc2M+CjxkZWZzPjxtYXJrZXIgaWQ9ImFycm93IiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjgiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0byI+PHBhdGggZD0iTTAgMCAxMCA1IDAgMTAiIGZpbGw9IiMzMTU2NTgiLz48L21hcmtlcj48L2RlZnM+CjxyZWN0IHdpZHRoPSIxMTYwIiBoZWlnaHQ9IjUxNSIgZmlsbD0iI2Y1ZjNlYiIvPgo8ZyBmb250LWZhbWlseT0iUGluZ0ZhbmcgSEssTm90byBTYW5zIFRDLHNhbnMtc2VyaWYiIGZpbGw9IiMxNjMzMzciPgo8dGV4dCB4PSI0NCIgeT0iNjUiIGZvbnQtc2l6ZT0iMzQiIGZvbnQtd2VpZ2h0PSI3MDAiPue0heW4neeOi+ifueWIhumBuOe3mjwvdGV4dD48dGV4dCB4PSIxMTE2IiB5PSI2NCIgdGV4dC1hbmNob3I9ImVuZCIgZm9udC1zaXplPSIxNiI+TXVKb0NvIOW3peS9jeS/r+imljwvdGV4dD4KPHBhdGggZD0iTTQ0IDg2SDExMTYiIHN0cm9rZT0iI2I4YzZiZCIvPgo8cmVjdCB4PSI1MCIgeT0iMjMxIiB3aWR0aD0iOTAyIiBoZWlnaHQ9IjY5IiByeD0iOSIgZmlsbD0iI2I4ZDljZCIgc3Ryb2tlPSIjNWY4YjgwIiBzdHJva2Utd2lkdGg9IjIiLz4KPHJlY3QgeD0iNTg0IiB5PSIzOTIiIHdpZHRoPSIzNjgiIGhlaWdodD0iNjAiIHJ4PSI5IiBmaWxsPSIjZTJkMGI2IiBzdHJva2U9IiM5Zjc1NTQiIHN0cm9rZS13aWR0aD0iMiIvPgo8dGV4dCB4PSI1NiIgeT0iMjE2IiBmb250LXNpemU9IjE4Ij7pgI/mmI7kuLvluLY8L3RleHQ+PHRleHQgeD0iNTg0IiB5PSI0NzciIGZvbnQtc2l6ZT0iMTgiPuaUvua1geWJr+W4tjwvdGV4dD4KPHJlY3QgeD0iMzg4IiB5PSIxMDgiIHdpZHRoPSI0NTMiIGhlaWdodD0iNjAiIHJ4PSI1IiBmaWxsPSIjZTdlYWUyIiBzdHJva2U9IiM4NDkzOGEiIHN0cm9rZS13aWR0aD0iMiIvPgo8dGV4dCB4PSIzODciIHk9IjE5MyIgZm9udC1zaXplPSIxNiI+MDHigJMxMCDCtyDkurrlt6XopobmoLjnt6nooZ3moLw8L3RleHQ+CjxwYXRoIGQ9Ik00MzMgMTA4djYwbTQ1LTYwdjYwbTQ1LTYwdjYwbTQ1LTYwdjYwbTQ1LTYwdjYwbTQ1LTYwdjYwbTQ1LTYwdjYwbTQ1LTYwdjYwbTQ1LTYwdjYwIiBzdHJva2U9IiM5OGE3OWMiLz4KPGcgc3Ryb2tlPSIjMzE1NjU4IiBzdHJva2Utd2lkdGg9IjMiIGZpbGw9Im5vbmUiIG1hcmtlci1lbmQ9InVybCgjYXJyb3cpIj4KPHBhdGggZD0iTTYzIDI2NWg3MiIvPjxwYXRoIGQ9Ik0yMzAgMjY1aDkyIi8+PHBhdGggZD0iTTQ0MiAyNjVoNzUiLz48cGF0aCBkPSJNNjM1IDI2NWgxMDAiLz48cGF0aCBkPSJNODgzIDI2NWg4NiIvPgo8cGF0aCBkPSJNNTgzIDI5OHYxMjFoMzg1Ii8+PHBhdGggZD0iTTc4NiAyMzF2LTYwIi8+CjxwYXRoIGQ9Ik04NDQgMTM5aDYxdjc5Ii8+PHBhdGggZD0iTTk0MSAxNThoMzl2MjYxaC0xMCIvPgo8L2c+CjxnIGZvbnQtc2l6ZT0iMTkiIGZvbnQtd2VpZ2h0PSI2NTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiPjx0ZXh0IHg9IjE3OSIgeT0iMjU5Ij4xIOiZn+iHgjwvdGV4dD48dGV4dCB4PSIxNzkiIHk9IjI4MiIgZm9udC1zaXplPSIxNSI+U08tMTAxIOe/u+ifuTwvdGV4dD48dGV4dCB4PSIzODIiIHk9IjI1OSI+5LiJ6Y+h6aCtPC90ZXh0Pjx0ZXh0IHg9IjM4MiIgeT0iMjgyIiBmb250LXNpemU9IjE1Ij7ikaAg5LiLIMK3IOKRoSDkuIogwrcg4pGiIOS4ijwvdGV4dD48dGV4dCB4PSI1ODAiIHk9IjI1OSI+MiDomZ/oh4I8L3RleHQ+PHRleHQgeD0iNTgwIiB5PSIyODIiIGZvbnQtc2l6ZT0iMTUiPlNPLTEwMSDmkKzntLDon7k8L3RleHQ+PC9nPgo8dGV4dCB4PSI4NTAiIHk9IjEzMCIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjY1MCI+MyDomZ/oh4I8L3RleHQ+PHRleHQgeD0iODUwIiB5PSIxNTUiIGZvbnQtc2l6ZT0iMTQiPuimhuaguOWPluaUvjwvdGV4dD4KPHRleHQgeD0iOTk2IiB5PSIyNzIiIGZvbnQtc2l6ZT0iMjIiIGZvbnQtd2VpZ2h0PSI2NTAiPueVmeiJmTwvdGV4dD48dGV4dCB4PSI5OTYiIHk9IjQzMCIgZm9udC1zaXplPSIyMiIgZm9udC13ZWlnaHQ9IjY1MCI+5pS+5rWBPC90ZXh0Pgo8L2c+PC9zdmc+Cg==",import.meta.url).href;const pu=["gauge","top","bottom"],vT={release:"留艙",reject:"剔除",review:"人工覆核"},yT={idle:"等候入料",intake:"入料",a1_above:"臂① 移向蟹籠",a1_down:"臂① 伸入蟹籠",a1_close:"臂① 夾實",a1_lift:"臂① 托起",a1_carry:"臂① 腕轉反轉搬往主帶",a1_lower:"臂① 放下主帶",a1_open:"臂① 鬆爪放帶",a1_home:"臂① 復位",a1_retract:"臂① 收回",to_gauge:"送往第一站",measure:"第一站量度",to_scan:"送往拍攝窗",scan:"同步取像",to_hold:"送入艙",to_eject:"送往剔除位",a2_push:"2 號 SO-101 搬往副帶",to_return:"沿副帶放流",a2_above:"臂② 伸向蟹",a2_down:"臂② 下降",a2_close:"臂② 夾實",a2_lift:"臂② 提起",a2_carry:"臂② 搬往副帶1",a2_lower:"臂② 放下",a2_open:"臂② 鬆爪",a2_out:"副帶1 送出",a2_home:"臂② 復位",a3_above:"臂③ 伸向蟹",a3_down:"臂③ 下降",a3_close:"臂③ 夾實",a3_lift:"臂③ 提起",a3_carry:"臂③ 搬往副帶2",a3_lower:"臂③ 放下",a3_open:"臂③ 鬆爪",a3_out:"副帶2 送出",a3_home:"臂③ 復位",to_review:"人工覆核中（限時）",drop:"跌入艙",manual:"手動示範",fault:"致動器異常"},fr=new Map,ko=new Map,c0={line:"流水線",auto:"全自動"};let $d="",Un,Nn,Oe,Ti=!1,u0=0,go=null,Gi=null,mu=[],Po=null,_s,Fn=!1,Fc=1,Dr=0,Lo="pass";const bT=4,_u=new Map;let Uc=null,Wi=null,ar=!1;const Kn=i=>{De("message").textContent=i};function h0(i){go=i;const e=fr.get(i);if(e){for(const t of pu)De("img-"+t).src=e.images[t];De("capture-label").textContent=i+" · "+e.audit.frameCount+" 組同步影像 · 虛擬 640×360 / 30 fps"}}function d0(i,e,t){const n=URL.createObjectURL(new Blob([e],{type:t})),r=document.createElement("a");r.href=n,r.download=i,r.click(),setTimeout(()=>URL.revokeObjectURL(n),5e3)}function xT(i){const e=i.audit.id,t={"record.json":Hl(JSON.stringify({...i.audit,routing:i.route,events:Oe.events.filter(n=>n.id===e)},null,2))};for(const n of pu)t[n+".png"]=Uint8Array.from(atob(i.images[n].split(",")[1]),r=>r.charCodeAt(0));d0(e+".zip",L1(t,{level:0}),"application/zip")}function gu(){const i=[];for(const[e,t]of[...fr].reverse()){const n=document.createElement("article");n.className="record";const r=document.createElement("div");r.className="record-title";const s=document.createElement("button");s.textContent=e,s.onclick=()=>h0(e);const o=document.createElement("strong");o.textContent=(["inspection","size","workflow"].includes(t.route.mode)?"":"試車 · ")+vT[t.audit.reviewEvents.length?t.audit.finalDecision:t.route.outcome];const c=document.createElement("em");c.className="mode-tag"+(t.mode==="auto"?" auto":""),c.textContent=c0[t.mode]??"流水線";const h=document.createElement("span");h.className="record-tags",h.append(o,c),r.append(s,h);const d=document.createElement("p"),f=t.audit.measurements,m=g=>Number.isFinite(g)?g.toFixed(2)+" mm":"—",_=t.audit.reviewEvents?.at(-1),v=_&&(_.source==="timeout"||String(_.operator).includes("逾時")),x=_?v?" 人工覆核逾時，視為不通過。":" 人工覆核："+(_.decision==="release"?"通過":"不通過")+"（"+_.operator+"）。":"";d.textContent="第①站殼闊 "+m(f.sizeMedianMm)+" ／模具開口 "+m(t.audit.profile.mouldOpeningMm)+"。"+t.audit.reasons.join(" ")+x;const w=document.createElement("button");w.className="download",w.textContent="下載影像同記錄",w.onclick=()=>xT(t),n.append(r,d,w),i.push(n)}De("records").replaceChildren(...i),De("log-count").textContent=i.length+" 宗"}const Oc=new Set;function ST(){if(!Oe?.events)return;const i=A=>fr.get(A)?.mode??ko.get(A)??"line",e=gT(Oe.events,i),t=JSON.stringify([e.total,e.spanSec,e.reviewCount,e.cases.map(A=>[A.id,A.mode,A.outcome,A.review])]);if(t===$d)return;$d=t;const n=(A,M)=>{const C=De(A);C&&C.textContent!==M&&(C.textContent=M)},r=e.total,s=(A,M)=>M>0?A/M*100:0,o=(A,M)=>s(A,M).toFixed(1)+"%",c=(A,M,C)=>{const H=document.createElement(A);return M&&(H.className=M),C!=null&&(H.textContent=C),H},h=(A,M)=>{const C=c("div","bar");C.setAttribute("role","img"),C.setAttribute("aria-label",M);const H=c("i");return H.style.width=Math.max(0,Math.min(100,A)).toFixed(1)+"%",C.append(H),C},d=(A,M="")=>"流水線 "+A.line+" 宗 · 全自動 "+A.auto+" 宗"+M,f=A=>{const M=c("div","chips");for(const C of A){const H=c("span",null,C.id);H.append(c("i",null,c0[C.mode]??"流水線")),M.append(H)}return M};n("stat-done",String(r)),e.throughputPerMin!=null?(n("stat-rate",e.throughputPerMin.toFixed(2)),n("stat-cycle",e.avgCycleSec.toFixed(1))):(n("stat-rate","—"),n("stat-cycle","—")),n("stat-review",r?o(e.reviewCount,r):"—"),n("stat-review-frac",e.reviewCount+" / "+r+" 宗");const m=(A,M,C,H,N)=>{const q=c("div","stat-row "+A),Y=c("div","stat-head");Y.append(c("strong",null,M));const ie=c("span");ie.append(c("b",null,String(C))," 宗 · "+o(C,r)),Y.append(ie),q.append(Y,h(s(C,r),M+" "+C+" 宗，佔已處理 "+o(C,r)));for(const B of H)q.append(c("p","stat-sub",B));return{el:q,cases:N}},_=e.destinations.release,v=e.destinations.reject,x=e.categories,w=e.review,g=m("release","留艙",_.count,[d(_),"直接入艙 "+x.directRelease.count+" 宗 · 覆核通過 "+w.pass.count+" 宗"],e.cases.filter(A=>A.outcome==="release")),b=m("reject","剔除",v.count,[d(v),"直接剔除 "+x.directReject.count+" 宗 · 覆核不通過 "+w.fail.count+" 宗 · 逾時 "+w.timeout.count+" 宗"],e.cases.filter(A=>A.outcome==="reject")),I=m("review","人工覆核",w.total,[d(x.review)],e.cases.filter(A=>A.review)),F=c("div","review-subs"),D=(A,M,C)=>{const H=c("div","sub-row "+A),N=c("div","sub-head");N.append(c("span",null,M));const q=c("span");return q.append(c("b",null,String(C))," 宗 · 佔覆核 "+o(C,w.total)+" · 佔總數 "+o(C,r)),N.append(q),H.append(N,h(s(C,w.total),M+" "+C+" 宗，佔覆核 "+o(C,w.total))),H};F.append(D("pass","通過（→ 留艙）",w.pass.count),D("fail","不通過（→ 剔除）",w.fail.count),D("timeout","逾時（→ 當不通過／剔除）",w.timeout.count)),I.el.insertBefore(F,I.el.querySelector(".chips")??null);for(const A of[g,b,I])A.cases.length&&A.el.append(f(A.cases));const U=c("p","stat-sub stat-legend",r?"互斥分類（直接／覆核）：直接留艙 "+x.directRelease.count+" 宗（"+o(x.directRelease.count,r)+"）· 直接剔除 "+x.directReject.count+" 宗（"+o(x.directReject.count,r)+"）· 人工覆核 "+x.review.count+" 宗（"+o(x.review.count,r)+"）＝ 100%":"未有已完成個案；第一宗 completed 之後會開始統計。");De("stat-bars").replaceChildren(g.el,b.el,I.el,U)}function Mi(){const i=Oe.phase==="idle",e=Oe.review??{},t=!!e.open;De("start").disabled=!i||Fn||Oe.armBusy||!!Oe.queued,De("start").hidden=Fn,De("pause").disabled=i&&!Fn||Oe.phase==="manual"||Oe.phase==="fault",De("manual-tab").disabled=!(i&&!t&&!Oe.armBusy&&!Oe.queued||Oe.phase==="manual"),De("line-tab").disabled=Oe.phase==="manual_home",De("auto-tab").disabled=Oe.phase==="manual"||Oe.phase==="manual_home",De("specimen").disabled=Fn,De("total-done").textContent=String(Oe.events.filter(s=>s.type==="completed").length).padStart(2,"0"),De("slot-count").textContent=t?"1":"0",De("case-label").textContent=Oe.activeId??Oe.queued?.id??Oe.pickJob?.id??"等候個案";const n=Ti?"已暫停":Fn&&Oe.phase==="idle"?Oe.queued?"全自動 · 準備下一隻":Oe.armBusy?"全自動 · 夾取下一隻":"全自動 · 等候":yT[Oe.phase]??(Oe.phase.startsWith("a3_")?"3 號臂執行覆核":Oe.phase==="manual_home"?"致動器復位":"輸送及對位");if(De("phase-label").textContent!==n&&(De("phase-label").textContent=n),De("sim-clock").textContent="T + "+Oe.time.toFixed(1)+" s",e.timeout&&e.id&&!Oc.has(e.id)){const s=fr.get(e.id);s&&(s.audit=p0(s,"reject","系統（逾時）","timeout"),Oc.add(e.id),gu())}De("review-case").textContent=e.id?"個案 · "+e.id:"";const r=De("review-timer");r.className="review-timer",t?e.decided?(r.textContent=e.passed?"已判：通過":"已判：不通過",r.classList.add(e.passed?"pass":"fail")):(r.textContent="距臂③ "+Number(e.remaining||0).toFixed(1)+" 秒",r.classList.add("live")):e.decided?(r.textContent=e.passed?"已判：通過":"已判：不通過",r.classList.add(e.passed?"pass":"fail")):e.timeout?(r.textContent="逾時 → 不通過",r.classList.add("fail")):r.textContent="未有個案",De("approve").disabled=De("decline").disabled=!t||e.decided,Oe.fault&&Kn(Oe.fault),ST()}function f0(i,e,t){return{count:Number(De("frames").value),profile:{metric:"width",mouldOpeningMm:Number(De("threshold").value),boundaryMm:1,mmPerModelMm:1/Nr.scale},observations:{appendageCount:e?10:8,shapeVote:e?"snow":"red_king",spineVote:e?"snow":"red_king",sex:t==="f"?"female":"male",quality:"clear"}}}function MT(){if(!De("threshold").reportValidity()||De("threshold").value==="")return;const[i,e,t]=De("specimen").value.split("-"),n=i==="snow",r=Number(t);_s=f0(r,n,e),Kn(""),mu=[],Gi=null,Po=null,Oe=Un.start("RKC-"+String(++u0).padStart(3,"0")),ko.set(Oe.activeId,"line"),Nn.setSpecimen(Oe.samples.find(s=>s.id===Oe.activeId).bodyId,r/160,n,e==="f"),Nn.consumeWaiting?.(Oe.pickCell),Mi()}function ET(){const i=[...De("specimen").options].map(e=>e.value);return i[Math.floor(Math.random()*i.length)]}function Zd(){if(!Fn||Ti||Oe.armBusy||Oe.queued)return;const i=ET(),[e,t,n]=i.split("-"),r=e==="snow",s=Number(n),o="RKC-"+String(++u0).padStart(3,"0");ko.set(o,"auto"),_u.set(o,{mm:s,snow:r,sex:t,settings:f0(s,r,t)}),De("specimen").value=i,Oe=Un.queuePick(o),Uc=null}function wT(){if(!Fn||Ti||Oe.phase!=="idle"||!Oe.queued)return;Oe=Un.promoteQueued();const i=_u.get(Oe.activeId);i&&(_s=i.settings),Kn("")}function TT(){const i=Oe.pickJob;if(i&&i.id!==Uc){Uc=i.id;const e=_u.get(i.id),t=Oe.samples.find(n=>n.id===i.id);e&&t&&(Nn.setSpecimen(t.bodyId,e.mm/160,e.snow,e.sex==="f"),Nn.consumeWaiting?.(i.cell))}}function AT(){if(Gi??={start:Oe.time,frames:[]},Oe.time+.0051<Gi.start+Gi.frames.length/30)return;const i=Gi.frames.length+1>=_s.count,e=Nn.captureFrame({raw:i,timeMs:Oe.time*1e3,bodyId:Oe.samples.find(t=>t.id===Oe.activeId)?.bodyId});Gi.frames.push(lT(e)),i&&(Po=e.raw),!(Gi.frames.length<_s.count)&&(mu=Gi.frames,Gi=null,Oe=Un.measureComplete())}function RT(){const i=Nn.captureFrame({raw:!0,timeMs:Oe.time*1e3,bodyId:Oe.samples.find(s=>s.id===Oe.activeId)?.bodyId}),e={...i.raw,gauge:Po?.gauge??i.raw.gauge,top:Po?.top??i.raw.top},t=fT({id:Oe.activeId,frames:mu,profile:_s.profile,observations:_s.observations,cameraFiles:Object.fromEntries(pu.map(s=>[s,s+".png"])),capturedAt:new Date().toISOString(),evidence:{...i.meta,source:"virtual MuJoCo cameras",profile:"LeRobot preview output",nominalFps:30,physicalCameraUsed:!1,savedImages:"last synchronized group"}}),n=t.decision,r={audit:t,images:e,mode:ko.get(t.id)??"line",route:{mode:"workflow",outcome:n}};fr.set(t.id,r),h0(t.id),gu(),Oe=Fn?Un.decideAuto(n,{review:Lo==="human"}):Un.decide(n)}function p0(i,e,t,n){const r=new Date().toISOString();return i.audit.decision==="review"?pT(i.audit,{decision:e,operator:t,decidedAt:r}):{...i.audit,finalDecision:e,reviewEvents:[...i.audit.reviewEvents||[],{decision:e,operator:t,decidedAt:r,source:n}]}}function kc(i){const e=Oe.review??{},t=e.id,n=fr.get(t);if(!e.open||!t||!n){Kn("目前沒有進行中的人工覆核。");return}if(e.decided){Kn("這一宗已覆核。");return}const r="船員";try{Oe=Un.reviewDecision(i)}catch(s){Kn(s.message);return}n.audit=p0(n,i?"release":"reject",r,i?"human_pass":"human_fail"),Oc.add(t),gu(),Mi(),Kn(i?"已判：通過":"已判：不通過")}function CT(){const i=n=>()=>{try{n()}catch(r){Kn(r.message)}};De("start").onclick=i(MT),De("pause").onclick=()=>{Ti=!Ti,De("pause").textContent=Ti?"繼續流水線":"暫停流水線",Mi()},De("speed").onchange=n=>{Fc=Number(n.target.value)},Lo=De("auto-review").value==="human"?"human":"pass",De("auto-review").onchange=n=>{Lo=n.target.value==="human"?"human":"pass"},De("approve").onclick=i(()=>kc(!0)),De("decline").onclick=i(()=>kc(!1)),De("view").onchange=n=>Nn.setView(n.target.value);const e=n=>{n&&(Fn=!1),Oe=Un.setManual(n),De("automatic").hidden=n,De("manual").hidden=!n,De("line-tab").setAttribute("aria-pressed",String(!n&&!Fn)),De("manual-tab").setAttribute("aria-pressed",String(n)),De("auto-tab").setAttribute("aria-pressed","false"),!n&&ar&&De("record").click(),n?(De("demo-arm").value="0",t()):(De("view").value="overview",Nn.setView("overview")),Mi()};function t(){const n=Number(De("demo-arm").value);try{Un.manualStage(n)}catch(r){De("demo-arm").value=String(Oe.manualArm),Kn(r.message);return}Oe=Un.snapshot(),Nn.setSpecimen(Oe.samples.find(r=>r.id==="DEMO").bodyId,n===0?1:.72),De("view").value="wrist"+(n+1),Nn.setView(De("view").value);for(const[r,s]of Object.entries(Oe.armTargets)){const o=De(r);o.parentNode.hidden=!r.startsWith("r"+(n+1)+"_"),o.value=s,o.parentNode.querySelector("output").textContent=Number(s).toFixed(2)+" rad"}Kn(n===0?"夾實後調低腕轉角度，從腕鏡方向順時針翻身。":"夾實細蟹，移到副帶上方後放開。")}De("demo-arm").onchange=t;for(const[n,r]of[["grasp",!0],["letgo",!1]])De(n).onclick=i(()=>{Un.manualGrip(r),Kn(r?"已附著夾爪":"已放開")});De("line-tab").onclick=i(()=>{Fn=!1,e(!1),De("line-tab").setAttribute("aria-pressed","true"),Mi()}),De("manual-tab").onclick=i(()=>{Fn=!1,e(!0),Mi()}),De("auto-tab").onclick=i(()=>{Fn=!0,Ti=!1,Dr=0,De("auto-tab").setAttribute("aria-pressed","true"),De("line-tab").setAttribute("aria-pressed","false"),De("manual-tab").setAttribute("aria-pressed","false"),De("pause").textContent="暫停流水線",Mi()}),De("record").onclick=()=>{ar=!ar,ar&&(Wi={kind:"mujoco_joint_demonstration",units:"metres and radians",nominalFps:30,steps:[]}),De("record").textContent=ar?"停止錄製":"開始錄製關節示範",De("episode-export").disabled=ar||!Wi?.steps.length},De("episode-export").onclick=()=>d0("mujoco-joint-demo.json",JSON.stringify(Wi,null,2),"application/json");for(const n of document.querySelectorAll("[data-camera]"))n.onclick=()=>{const r=n.dataset.camera;fr.has(go)&&(De("zoom-image").src=fr.get(go).images[r],De("zoom-image").alt=De("img-"+r).alt,De("zoom-name").textContent=go+" · "+De("img-"+r).alt,De("zoom").showModal())};De("close-zoom").onclick=()=>De("zoom").close()}async function PT(){const i=await Promise.all([f1,p1,m1].map(async _=>{const v=await fetch(_);if(!v.ok)throw Error("WASM 分段載入失敗");return v.blob()})),e=URL.createObjectURL(new Blob(i,{type:"application/wasm"})),t=await d1({locateFile:()=>e}),n=new t.MjVFS,r=Object.assign({"./assets/Carapace_solid_shell.msh":yv,"./assets/Carapace_solid_shell.png":bv,"./assets/Carapace_spines_and_tubercles.msh":xv,"./assets/Carapace_spines_and_tubercles.png":Sv,"./assets/Corneas.msh":Mv,"./assets/Corneas.png":Ev,"./assets/L_cheliped_cutter.msh":wv,"./assets/L_cheliped_cutter.png":Tv,"./assets/L_walking_leg_1.msh":Av,"./assets/L_walking_leg_1.png":Rv,"./assets/L_walking_leg_2.msh":Cv,"./assets/L_walking_leg_2.png":Pv,"./assets/L_walking_leg_3.msh":Lv,"./assets/L_walking_leg_3.png":Iv,"./assets/R_cheliped_crusher.msh":Dv,"./assets/R_cheliped_crusher.png":Nv,"./assets/R_walking_leg_1.msh":Fv,"./assets/R_walking_leg_1.png":Uv,"./assets/R_walking_leg_2.msh":Ov,"./assets/R_walking_leg_2.png":kv,"./assets/R_walking_leg_3.msh":Bv,"./assets/R_walking_leg_3.png":zv,"./assets/Rostrum_mouthparts_and_antennae.msh":Hv,"./assets/Rostrum_mouthparts_and_antennae.png":Gv,"./assets/Ventral_plates_and_tucked_P5.msh":Vv,"./assets/Ventral_plates_and_tucked_P5.png":Wv,"./assets/base_motor_holder_so101_v1.stl":Xv,"./assets/base_so101_v2.stl":jv,"./assets/motor_holder_so101_base_v1.stl":qv,"./assets/motor_holder_so101_wrist_v1.stl":Yv,"./assets/moving_jaw_so101_gripper_part0_v1.stl":Kv,"./assets/moving_jaw_so101_gripper_part1_v1.stl":$v,"./assets/moving_jaw_so101_gripper_v1.stl":Zv,"./assets/moving_jaw_so101_v1.stl":Jv,"./assets/rotation_pitch_so101_v1.stl":Qv,"./assets/sts3215_03a_no_horn_v1.stl":e1,"./assets/sts3215_03a_v1.stl":t1,"./assets/under_arm_so101_v1.stl":n1,"./assets/upper_arm_so101_v1.stl":i1,"./assets/waveshare_mounting_plate_so101_v2.stl":r1,"./assets/wrist_roll_follower_so101_camera_mount.stl":s1,"./assets/wrist_roll_follower_so101_gripper_part0_v1.stl":a1,"./assets/wrist_roll_follower_so101_v1.stl":o1,"./assets/wrist_roll_pitch_so101_v2.stl":l1}),s=await Promise.all(Object.entries(r).map(async([_,v])=>{const x=await fetch(v);if(!x.ok)throw Error("資產載入失敗 "+_);return[_.slice(2),new Uint8Array(await x.arrayBuffer())]}));for(const[_,v]of s)n.addBuffer(_,v);const o=t.MjModel.from_xml_string(_1,n);n.delete();const c=new t.MjData(o);Un=ew(t,o,c),Nn=await iT(De("world"),t,o,c),Oe=Un.snapshot();const h=["底座","肩","肘","腕俯仰","腕轉","夾爪"];Object.keys(Oe.armPositions).forEach((_,v)=>{const x=t.mj_name2id(o,19,_),[w,g]=o.actuator_ctrlrange.slice(x*2,x*2+2),b=document.createElement("label");b.className="field";const I=document.createElement("span");I.className="slider-label",I.textContent=h[v%6];const F=document.createElement("output");I.append(F);const D=document.createElement("input");Object.assign(D,{type:"range",id:_,min:w,max:g,value:0,step:(g-w)/600}),D.oninput=()=>{const U=Number(D.value);F.textContent=U.toFixed(3)+" rad",Un.setManualTarget(_,U)},b.append(I,D),De("sliders").append(b)}),CT(),De("loading").hidden=!0,De("engine-state").textContent="運行中",Mi();let d=performance.now(),f=0;function m(_){const v=Math.max(0,Math.min(.1,(_-d)/1e3));d=_;try{if(!Ti&&Oe.phase!=="fault"){if(Oe=Un.update((Oe.phase==="scan"?1/30:v)*Fc),window.__state=Oe,Oe.phase==="measure"?AT():Oe.phase==="scan"&&RT(),Oe.phase==="manual"&&Oe.activeId&&De("manual").hidden){De("automatic").hidden=!0,De("manual").hidden=!1,De("demo-arm").value="1",De("demo-arm").disabled=!0,De("view").value="wrist2",Nn.setView("wrist2");for(const[x,w]of Object.entries(Oe.armTargets)){const g=De(x);g.parentNode.hidden=!x.startsWith("r2_"),g.value=w,g.parentNode.querySelector("output").textContent=w.toFixed(2)+" rad"}Kn("已量出細蟹。可開始錄製，再夾住搬到副帶。")}if(Oe.phase!=="manual"&&De("demo-arm").disabled&&(ar&&De("record").click(),De("automatic").hidden=!1,De("manual").hidden=!0,De("demo-arm").disabled=!1,De("view").value="overview",Nn.setView("overview")),ar&&Oe.phase==="manual"&&(!Wi.steps.length||Oe.time-Wi.steps.at(-1).time>=1/30-.003)){const x={time:Oe.time,targets:Oe.armTargets,positions:Oe.armPositions,arm:Oe.manualArm+1,attached:Oe.attached,crab:Oe.samples.find(w=>w.id===(Oe.activeId??"DEMO"))};(!Wi.steps.length||Oe.time-(Wi.lastImageTime??-1)>=.2)&&(x.camera="wrist"+x.arm,x.jpeg=Nn.wristImage(x.camera),Wi.lastImageTime=Oe.time),Wi.steps.push(x)}Fn&&Lo==="pass"&&Oe.review.open&&!Oe.review.decided&&kc(!0),Fn&&!Ti&&(Oe.phase==="idle"&&Oe.queued&&!Oe.arm2Busy?(Dr=0,wT()):!Oe.armBusy&&!Oe.queued?Oe.events.some(x=>x.type==="started")?(Dr+=(Oe.phase==="scan"?1/30:v)*Fc,Dr>=bT&&(Dr=0,Zd())):(Zd(),Dr=0):Dr=0),TT()}_-f>45&&(Nn.draw(),Mi(),f=_)}catch(x){Ti=!0,Mi(),Kn(x.message),console.error(x)}requestAnimationFrame(m)}requestAnimationFrame(m)}PT().catch(i=>{De("loading").textContent="場景載入失敗："+i.message,De("engine-state").textContent="載入失敗",console.error(i)});const LT=Object.freeze(Object.defineProperty({__proto__:null},Symbol.toStringTag,{value:"Module"}));
