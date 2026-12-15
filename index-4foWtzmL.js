(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const fv=""+new URL("Carapace_solid_shell-BcMetShu.msh",import.meta.url).href,pv="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAICAIAAACZNLboAAAB50lEQVR42mOIVlIbPCgOiJTV41TV49TUE9U00tTUs9XUkrR00rW0srU087XU83W0cvV0CvW0yvQ0KvQ1ioz0yo10ao00a421q0z16011Wky1ms10my30Oix0ui20O6z0e6z1Jljr9NkaTLTVm2qrO8nBaLqD/iwHvRlORnOcDBY46c1zNVrgajTdw6LXx67F37U1wK0t0L092L0j2LMz1LMrzKs7zLsnwqc3wrcvyq8/2n9CjP/EWP9JcUGT4wOnJAROTQielhQ8PTlkRmrozNSwWWlhszPC5mREzM0Mn5cVMT8nakFO1MLc6EV5MYsLYpYUxi4til1WFLe8OH5FacLKsoRV5YmrKxLXVCatrUpeV528viZlQ23qxrq0TfVpmxvStzRmbG3K2Nacub0la0dr9s62nF3tObs6cnd35u7pytvbnb+vJ39/b8HB/sKDE4oOTyw+MqnkyOSSo1NKjk0tPT6t7OT08pMzyk/NrDg9q+LM7Mqzc6rOza06P6/6wvyaiwtqLy2su7yo7srihqtLGq8tbby+rOnG8uabK1purWy9vartzur2u2s6hj1iGM0AoxlgNAOMZoDRDDCaAUYzwGgGGM0AoxlgNAOMZoDRDDCaAUYzwGgGGM0AoxlgNAOMZoDhjQCYYHOOuO/duQAAAABJRU5ErkJggg==",mv=""+new URL("Carapace_spines_and_tubercles-DrXuedOQ.msh",import.meta.url).href,_v="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAICAIAAACZNLboAAABCUlEQVR42u3Ty0oCURwHYJ8m6k/OzLnMyZlxpqNZZmSFdBNTx9m0CGqTC1sYZFBRUEQLg4qKEkUoKiq6PFyvIfGD7xW+WDhEg2uYaiMUEVXiFMapYlKZU8RondG2QZvc2JCjW5Lq0qjbVsM2G8rcGWPNhLnrWE2Xt1xr37P2fHHos6OAHWhxotlxSpym+dmEOM+Ii4xoT/L2lLjMyqtpcZ2TNzl5NyNvZ9V9Xj3kVWfOfpxPdBdUp+D0Ck530e0tJfvLXn/Ff1r1nov+SzH5WgreSsH72vhHOfis6q+q/g71Ty31G6Vh8MUQAAEQAAEQAAEQAAEQAAEQAAEQAAEQAAEQAAEQAAH+tz8ZmjO4z4ez9QAAAABJRU5ErkJggg==",gv=""+new URL("Corneas-lgWMI41j.msh",import.meta.url).href,vv="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAICAIAAACZNLboAAAARElEQVR42u3TwQmAMAAEsC5QUZSDwu0/p67gUwlkhYzMvLJm+tjSPT3SM73SwCcNARBAAAQQAAEEQAABEEAABBCAf7sBdfk3N9m+XiUAAAAASUVORK5CYII=",yv=""+new URL("L_cheliped_cutter-CzXs_TmD.msh",import.meta.url).href,bv="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAICAIAAACZNLboAAACKElEQVR42mOwUJKhP7JSkrVRlrNXkXNUkXdWVXBVU/RQU/RSV/LRUPbTUAnUVAnWUg3VUovQVo/SUY/R0YjT1UzU00rW00rV10430Mky0M0x1M0z0isw0ss11Soy1Ssw1yk21yuzMCizMCy3NKq0Nq6xNqq0Na2zNW6wNal3MG1yMG0BIifTNiezVleLTleLbleLHneL6a5GfZ4WEzwtl7nqTfG2XO6uN8/bdLmX8Xw/i1XeRkv9zdb4mq4IMF8WZLEoxHZViPmaEKsNoRYrwu3Xh1uvjrLbEGm7JcpmQ4z9lhj7bbF2c1KDtyY4b0103pTivjPJZVeKy84099VZQWuyg9YDUW7wurzQlYWRq4qi1hZHbSyOXFsas6I8YWNZ7Oby2O0VMVsr47ZWxW+oS9tTE7e/JuZwbfTBurgj9bFH62OPN8SebIw91pJ0oiXpaFvasfa0ox0ZxzozjndlHu/JOt6bc6S/4OiEwsOTio9OKjk+ufjklJJTU0tOTys9Nb381MzK07Mqz8yuOjun+uzcmnPzas/Prz2/sO7iorqLi+svA9HSxivLmq4sb766ouXqytZrq9qur+64sabjxrqum+u7b27oubWx99amvtub+29vmXBn68Q72yff3THl7s6p93ZNu797+v09M4YuYhjNAKMZYDQDjGaA0QwwmgFGM8BoBhjNAKMZYDQDjGaA0QwwmgFGM8BoBhjNAKMZYDQDjGaA4Z0BAKbveR6NdKeeAAAAAElFTkSuQmCC",xv=""+new URL("L_walking_leg_1-DEhpq_kZ.msh",import.meta.url).href,Sv="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAICAIAAACZNLboAAACJklEQVR42mOwVpIZEOSgJOOoLOOoKuOkJuOipuSppuStpuSqpeSupeqrpRarphaore6rpxajpRapq56irRWtr5msp5Wqr5VqoJNmpJVgopdjpJdvpJdtql1oqp9vrptkrV9mYVRiaVhqbVRhbVRlbVRkb15ra1xva1rrYN7kYNroaN7iZNbmZNbkat3patHibtXtbtHnbjHF3XSCp+UyV73J3lZLPAxm+VhM9reZ52exwsd4ib/5CiAjwHxBsN3sMKc1IearQ6zXh1quDrfdEG69OsphY6Ttliib9TGOW2Pst8XZL0gJ2JLgvCPRcWuyy7Zkt+2pbpvTvVZkB2/K9N2S5bcmN3RdXujqgvBVhZGrimPWlURvLIlaUZ6wrTRyc3ns5oq4rZVxm6sT19elba1N2laXvKM+eUdD6u6GlJ1NqfuaUne1ZOxrTT/YlnGwPXN/Z/aRzsyDXbkHevKO9OQd7Cs41F90eELR0YlFRycXH59Scmxq2YlpZSeml5+YUXlyZuWpWVVnZledmVN9dm7N2Xm15+bXnV9Yd3FR3aXF9ZeWNFxe2nh5WfOV5c1XV7RcXdl6bVXb9dUd19d03ljXdXN9980NPbc29t7a1Hd7c//tLRPubJ14d9vku9sn39s55d7Oqfd3Tx/SiGE0A4xmgNEMMJoBRjPAaAYYzQCjGWA0A4xmgNEMMJoBRjPAaAYYzQCjGWA0A4xmgNEMMJoBhncGAAB7PHZmOMHvbQAAAABJRU5ErkJggg==",Mv=""+new URL("L_walking_leg_2-CnPIF9mZ.msh",import.meta.url).href,Ev="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAICAIAAACZNLboAAACIUlEQVR42u3TC08ScQAAcD+Iq3YZJfEobsdDugIc3RgIFjrCYSKdr5CACRKigAT5QEHCR1FUMyMK8Q4QiYjCGst02TLN1LSvEt+i1f7b7yv8qvhQ9V8hgKqFJ48Ja46LTp0QUSAJBZJSIDEVwqiQlAo1nK1R0E430ilXGBQN/UwbvVZHr+1gULsrmDScRe1i0W7CDCOLYUCoZoRp5ND0PKaVe97CO6dHYTuf5eCz7CjsRGEXijgFsEeAeAXIcD3bJ2L7xMiYmOuvwLgBjBuUcEMSXhSD70nrZmXsiIwTaeA9ktfFZMiCghOXc+KNHEKBRJsFhBJJNPHJZt6iCiVVfEKNkmo003JhqVWY1VzMXr80j8vTWvFKe30Kx5ZxLIdfznVKYnplUn91sbeJMCgTRlXSdI0wq1JmFdmnJi0tcZs23a9J21oz9raK7ICWcHa+HtTmh3QFZ3vBfeOdW1ccxouejjferre+7uJIT2mk5/2ovjTeu+o3rE7cKk2aPgRMH4Pm8pS5HOorhy3laeunGevabP/anG39/u3PD+wbkYGNh471qONLdHDz8dDmE9fXp85v866tZ66tBff358PbMc/2izs7ce/OS9+PV3d3E6O7ybGfS+N7hH+PnNhPTe6nAweZ4MHy1K9s6HAlfJgLH+Wnj/Izvwtz/7QqEAAEAAFAABAABAABQAAQAAQAAUAAEAAEAAFAABAABAABQID/O8AfZhF2BvG4Ul4AAAAASUVORK5CYII=",wv=""+new URL("L_walking_leg_3-Cp6R6e7O.msh",import.meta.url).href,Tv="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAICAIAAACZNLboAAACIElEQVR42u3T7U5SYQAAYC+EX1hOTngIBDx8hHKUmDMDJ2EQGeoRodQdPpIYCARCBAgSFpnVmKWASAhCCLHQlYtMtzLT1LRbibtotXd7buGp4xAJfwW/pp6AniegDTXE9kZiB4kogIhC6Fw3ROwl1feRSBJyoxhuGIIg7AKEkSEMJmEUkpoCq6hNGJ08SoNxGqxmknEGBW9pGubAdxGqgXVRx6FqL9HMHJqF22zh0a08Ot7OdLQxnDUo040ypwTMhwLEexnxCZFpIRLoRIKd7CUBHO5ix4RwpJsdEvHmRNzEleaomBUTtSz2sOI9yLwUTfcykhLO6jUkJeVm+jgpWWtWxs3c4KUV/JyiNd/ftoBdzSvR9QH++iBaHOwoYoKiSrhyW5zXdCVHJYlxaRy/vqyVp7SylE6e1suzBnncqFybUGSMN3P3+vOmW3mzMm1VFSwDBetQwYaV7YNlO1Z2DJecIyWXuuIaee/WVB5oNj2aivfOhm9swz++5R/bDOAfgtqPM7qtkO7TI/3nsL46a6g+mahGjNWnpu0505dnpu15885z886Lyd2Xk7tR69eo9duCbe+Vbe+1/fvi/f0lx37M+SM+dZBwHSy7D5OewxXPzzfeo7TvaNV/nJk+zgZO1oInuZlf+dDp2/BpIXxWnD0rPf79LvJPqwMBQAAQAAQAAUAAEAAEAAFAABAABAABQAAQAAQAAUAAEAAE+L8D/AHfn3Y2RX4oOAAAAABJRU5ErkJggg==",Av=""+new URL("R_cheliped_crusher-Bt_aUQ-k.msh",import.meta.url).href,Rv="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAICAIAAACZNLboAAACJklEQVR42u3TeU+ScQAAYD9IanLIFYIv18uVSKECDc2hAnHoSJgUutBAFAFBCSMThkEntkwokFuU6h/X5CizS8sr6qvUp2ir/bbnKzx1MOLM38dC1HOQ9edRDTx0Ax/deLG5sQNztgvbJMI2XcIhJHhEDx7ZS0BKz6H6iSg5EX2lBa0iNWvImCEyRtuKHYawegpuhIK7RsUbafhROmGMQTDBRDNMMjPJFlarlQ3Z2NAMB7JzISeX6uDRXDzaHI/m5tM8fJr3An1BwPAJYF8nfF8ABbrofiEcFbSERHC0k7QipkZFlIiEGRdDa930hIQeuwxHpOznUk5cyliXsjJ9zMQANzPATsu5OTmnoGBnlW2FP9RtUa24qGkvDrXntR1bWkFeJyzohcmRnqyhO329N2mUJkf702N9qRuytEmWGlfkx2Uxy2DOrNywKDcnlQWremtKk7brtqcV2zbljk3x1q4q2ZUlp6o8qy67NFX3YGVeW/Vcrdwarnp11QV92Weo+gylRWN5aWzHbyoFTKXgRGl5orx8sxIyvwub34ctuw8mdx9aPzya2ns8vffE9jEy82nF/vmp/cszx9dVx/6qc39t9iDqOoi5v72Y+/5y/jDuOUx4j9a9R6nbx2nfcebOSXbxJHf3NL90uuH/UQjUNoO1YrD26t7P16Ffb8L/tDoQAAQAAUAAEAAEAAFAABAABAABQAAQAAQAAUAAEAAEAAFAgP87wG8U8XF+AaQ9JgAAAABJRU5ErkJggg==",Cv=""+new URL("R_walking_leg_1-TzJU7gA1.msh",import.meta.url).href,Pv="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAICAIAAACZNLboAAACIUlEQVR42u3T+VIScQAAYB+Ev7ZRYofLzY1F3AkQMScIpiI8QlGQIEoITC5BQPBABQ21QxrKUNS4EUrIoaYiumws0zS1V8m3aGp+M98rfFUsiPBXsCEC5xSBU03g1pyAGk9DPBLUBEPNMCSEoVZitZBCFFGIl6g1ChjuhWElGVZQST10kppGVdVSes+QbyFUPULVomQ9StMxKPIG+h2s1sikd7FRMwuxsRALjthxdAivs3Dq3GzUxUE9XNTLZYzyGONNJ5gTzViQj/pbsEALc5FPn73AjJynLQgYYcHZ0MX6VQESETGWRVhUjCVFaEjCSVxGY1fqUxJsTYonpQ3xtnOpNjzbjsdl3IyMvd7JfqwU5+SN+W5uVsHPK/gFJS+tFsZuiLIaYVorjupaE32SuP5qUi+NG9rjxo5Ef8eKSZ4ZuJY2yVLWrpylM2eVJx2qF4PdRbt8w9FTcCqKLuWmW1kcVr30XN/0qksjmtKopjSmLfluln2aV5N9r6f07/y6N4Hbb6cN72cM5bvGcrC/PDdQmTdV7pk/3DdXHlg+PrR+WrB9Dtm+PBrcCtu3wo6vTxzbi0PbT53fIs7vS66dZfdOdPjHimd31bu7NrL3bGwvNv4z4dtPTuynJg/SUwcZ/69s4HB9+jA3c5QPHj0PHm/MHhfmfhfn/2lVIAAIAAKAACAACAACgAAgAAgAAoAAIAAIAAKAACAACAACgAD/d4A/L6dzrtG4J64AAAAASUVORK5CYII=",Lv=""+new URL("R_walking_leg_2-T3Vzh6NQ.msh",import.meta.url).href,Iv="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAICAIAAACZNLboAAACJUlEQVR42u3T+05ScQAAYB+Evw6FcHIk5OEinkFnAnMaxYCBFGJAZiAGKRdv3CnBuJRoVmJZKgqOS9ih4GRraK1RdtNM03iVeotW+23fK3wNPIj0V5yFSBiZhJ0kYRSSkAIJGyERFRLRyGKYfA6GFLQTslNUFUzrgWE9DF+BYRmTcpHRqG+mmuj0PkZTLwIPMOkWJt2MwFaEbmE3GXin7RyGndOsFSC2NuYYjznedsaFtnhQxMtHfALEL0ACGBLEWD4hKyTkhITsKTEnKmbHOtjxDu6iiJHo5KbE9GQXa7GTNS9pXelqWTrPTktYKSlnWdqaVAjSck5GzssruBklWlDyct1ooRstqtGcRrBxiY9r+AsGKa7FSpcxXN9e0gvLhvZcv2TNJMsaL2TMstR1ZXZQvm5RZq2q/A1VfkhdGFavOnoLdk3RoSk6e16MaPBRbc7Vh0/oSi592a0j3LqKx7DpNVT8V4lAPxG8Rtwyvpo0bYYGiLB5O2x8HbFsRQbfRK3VmLUaH6reHd6atm0nbG9n7O9mHe//mHPW7jtrD0Y+PBytzY99TI7vLEzsPHJ9euz6/MT95an765Ln27J3d8W3m/LvrQb21oLf0zf3M5P766Ef2fBBbuogf/uwEDl8Fv1ZjB1txI+e3znGp49LiV8vZ+rl2XrlXp2Y+3c1gAAgAAgAAoAAIAAIAAKAACAACAACgAAgAAgAAoAAIAAIAAL83wF+A8hUen5P6lihAAAAAElFTkSuQmCC",Dv=""+new URL("R_walking_leg_3-CekuEM1g.msh",import.meta.url).href,Nv="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAICAIAAACZNLboAAACJ0lEQVR42u3TjU4ScQAAcB+EapGh3eqSywM6QIQCRliokUyHggMRpAITBCUEUjGUQAYpC2sQUz7EAI9UCLEyszWyL83U1Fept2i1//Z7hV8FnUj4K5hnCHWVhPqzBA6JwCWd4Fad5FWf4p07zYeIDRCxCSIKL1SJ4MpmmKiAIBUE3URI7TXVahjSwnAX+bwchXoQWI/AWgqkR+FeCtyNkY00pJ9WY8TIBgZioSP3GZeszFobE7WzUEc9OvIHBx29QrXyaS4ubYxHd/NpXj41wK+dFGBR7kW/EAsLkFADNSKkhG7Qk0JkTkSJNGKxJlq0mTHTwk6JqSkxlr51OSGpy0joqVZWtpWJtzEzUlZOysI72GFl47KMvdzJwRXcrFJQUF7Fu6/FtWJccz3XI0rebZnXSRK9bbE+6cK9tpRBmjZK4yZ5tr990dSBm2W5AVnOIk8PqVasnUtDirxNkbcrC46uokO5OqxaHVEXnZqSU/NmTF1y3V4bv1Oa0L1269Y8+nWPbsOrf+szvPP1rfsNGwHj+8emzSnT5rT5Q3CgHDR/fDJYDg2WZyyfnlq2nlm3wtbPEduX57avUfu3qP37rGN77sF2bHgnPrqTcP5IOnfnH+4uuH6+GN9LT+xl3PvZR/uLngPce5Cb/PXSd7jkP1wJHOUDR4Wp41fTx8Xgv6sCBAABQAAQAAQAAUAAEAAEAAFAABAABAABQAAQAAQAAUAAEOD/DvAbX+R5PvRtjcwAAAAASUVORK5CYII=",Fv=""+new URL("Rostrum_mouthparts_and_antennae-geTLTpvQ.msh",import.meta.url).href,Uv="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAICAIAAACZNLboAAABIklEQVR42u3TW0vCUBwAcD9L0IgTDhwdWejgbG6eLZF1gYIubNMmdqOHRfMyzaK3oKcg6M2HZk7XNOjBLCs/WX6KoPjD7yv8YhVu7k87wcjBC1U8X8dMPcl4PNPk0cUyaqVQK40uBXQlsI4kXBP2TBHOZyhxKampxFPJTZZ/kBOP0qKfifsK61P2aUZjA43r5hK9HNfPc2Eeh/pSpONoDQ/Wk8MNPthM3+7p7W35ztCDHfHe0tvmyssuGRrSqyGODPJmkrEljgvie1H62M9MbHlSUj7L2a8D+n1Ip0fq9Fgbna4OnK2Oa3Rcs1uxgmqhVyv2PTts2M+NUtQsg98RgwAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkCA/+0HVVY6512jD9QAAAAASUVORK5CYII=",Ov=""+new URL("Ventral_plates_and_tucked_P5-BSwaqv29.msh",import.meta.url).href,kv="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAICAIAAACZNLboAAAAjklEQVR42u3TaQ7BQABA4d5blNgqKGL/Z43Sij2WcghL2zGdRq/iHHjJO8L7tFs/QX/YfZB8DPXnSPfGKX+S9qYZ38oGs1wwzwu7IBxDLIqvZUmuynJdkRsz3FbDXU3t6+rQUMdmdGpF5/bb7cSXbnztfW8aKwAAAAQAABAAAEAAAAABAAAEAAAQAH4bwAe7BP2aGPSsYAAAAABJRU5ErkJggg==",Bv=""+new URL("base_motor_holder_so101_v1-Bc4aOhyN.stl",import.meta.url).href,zv=""+new URL("base_so101_v2-9vvbk-vW.stl",import.meta.url).href,Hv=""+new URL("motor_holder_so101_base_v1-CypGZORh.stl",import.meta.url).href,Gv=""+new URL("motor_holder_so101_wrist_v1-NZkb7-58.stl",import.meta.url).href,Vv=""+new URL("moving_jaw_so101_gripper_part0_v1-BkgM2MZx.stl",import.meta.url).href,Wv=""+new URL("moving_jaw_so101_gripper_part1_v1-nPxAuNkv.stl",import.meta.url).href,Xv=""+new URL("moving_jaw_so101_gripper_v1-BPofHIrj.stl",import.meta.url).href,jv=""+new URL("moving_jaw_so101_v1-N19jEu5i.stl",import.meta.url).href,qv=""+new URL("rotation_pitch_so101_v1-6HCTJsfh.stl",import.meta.url).href,Yv=""+new URL("sts3215_03a_no_horn_v1-Bi7JD3LZ.stl",import.meta.url).href,Kv=""+new URL("sts3215_03a_v1-O8ZSxjgJ.stl",import.meta.url).href,$v=""+new URL("under_arm_so101_v1-CQum_pFe.stl",import.meta.url).href,Zv=""+new URL("upper_arm_so101_v1-dLsf2FrX.stl",import.meta.url).href,Jv=""+new URL("waveshare_mounting_plate_so101_v2-B5U-1x1Y.stl",import.meta.url).href,Qv=""+new URL("wrist_roll_follower_so101_camera_mount-DBN90SP6.stl",import.meta.url).href,e1=""+new URL("wrist_roll_follower_so101_gripper_part0_v1-C7iwcaCM.stl",import.meta.url).href,t1=""+new URL("wrist_roll_follower_so101_v1-VovIaqy-.stl",import.meta.url).href,n1=""+new URL("wrist_roll_pitch_so101_v2-s8VT16PI.stl",import.meta.url).href,i1="modulepreload",r1=function(i,e){return new URL(i,e).href},rh={},s1=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let d=function(f){return Promise.all(f.map(m=>Promise.resolve(m).then(_=>({status:"fulfilled",value:_}),_=>({status:"rejected",reason:_}))))};const o=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),h=c?.nonce||c?.getAttribute("nonce");r=d(t.map(f=>{if(f=r1(f,n),f in rh)return;rh[f]=!0;const m=f.endsWith(".css"),_=m?'[rel="stylesheet"]':"";if(n)for(let S=o.length-1;S>=0;S--){const T=o[S];if(T.href===f&&(!m||T.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${_}`))return;const g=document.createElement("link");if(g.rel=m?"stylesheet":i1,m||(g.as="script"),g.crossOrigin="",g.href=f,h&&g.setAttribute("nonce",h),document.head.appendChild(g),m)return new Promise((S,T)=>{g.addEventListener("load",S),g.addEventListener("error",()=>T(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(o){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=o,window.dispatchEvent(c),!c.defaultPrevented)throw o}return r.then(o=>{for(const c of o||[])c.status==="rejected"&&s(c.reason);return e().catch(s)})};var a1=(async function(i={}){var e,t=i,n=typeof window=="object",r=typeof WorkerGlobalScope<"u",s=typeof process=="object"&&process.versions?.node&&process.type!="renderer",o=!n&&!s&&!r;if(s){const{createRequire:a}=await s1(async()=>{const{createRequire:l}=await Promise.resolve().then(()=>xT);return{createRequire:l}},void 0,import.meta.url);var c=a(import.meta.url)}var h="./this.program",d=(a,l)=>{throw l},f=import.meta.url,m="";function _(a){return t.locateFile?t.locateFile(a,m):m+a}var g,S;if(s){if(!(typeof process=="object"&&process.versions?.node&&process.type!="renderer"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");var T=process.versions.node,y=T.split(".").slice(0,3);if(y=y[0]*1e4+y[1]*100+y[2].split("-")[0]*1,y<16e4)throw new Error("This emscripten-generated code requires node v16.0.0 (detected v"+T+")");var b=c("fs");f.startsWith("file:")&&(m=c("path").dirname(c("url").fileURLToPath(f))+"/"),S=l=>{l=E(l)?new URL(l):l;var u=b.readFileSync(l);return R(Buffer.isBuffer(u)),u},g=async(l,u=!0)=>{l=E(l)?new URL(l):l;var p=b.readFileSync(l,u?void 0:"utf8");return R(u?Buffer.isBuffer(p):typeof p=="string"),p},process.argv.length>1&&(h=process.argv[1].replace(/\\/g,"/")),process.argv.slice(2),d=(l,u)=>{throw process.exitCode=l,u}}else if(o){if(typeof process=="object"&&process.versions?.node&&process.type!="renderer"||typeof window=="object"||typeof WorkerGlobalScope<"u")throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)")}else if(n||r){try{m=new URL(".",f).href}catch{}if(!(typeof window=="object"||typeof WorkerGlobalScope<"u"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");r&&(S=a=>{var l=new XMLHttpRequest;return l.open("GET",a,!1),l.responseType="arraybuffer",l.send(null),new Uint8Array(l.response)}),g=async a=>{if(E(a))return new Promise((u,p)=>{var v=new XMLHttpRequest;v.open("GET",a,!0),v.responseType="arraybuffer",v.onload=()=>{if(v.status==200||v.status==0&&v.response){u(v.response);return}p(v.status)},v.onerror=p,v.send(null)});var l=await fetch(a,{credentials:"same-origin"});if(l.ok)return l.arrayBuffer();throw new Error(l.status+" : "+l.url)}}else throw new Error("environment detection error");var L=console.log.bind(console),U=console.error.bind(console);R(!o,"shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");var I;typeof WebAssembly!="object"&&U("no native wasm support detected");var F=!1;function R(a,l){a||ht("Assertion failed"+(l?": "+l:""))}var E=a=>a.startsWith("file://");function D(){var a=Xo();R((a&3)==0),a==0&&(a+=4),Pe[a>>2]=34821223,Pe[a+4>>2]=2310721022,Pe[0]=1668509029}function G(){if(!F){var a=Xo();a==0&&(a+=4);var l=Pe[a>>2],u=Pe[a+4>>2];(l!=34821223||u!=2310721022)&&ht(`Stack overflow! Stack cookie has been overwritten at ${V(a)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${V(u)} ${V(l)}`),Pe[0]!=1668509029&&ht("Runtime error: The application has corrupted its heap memory area (address zero)!")}}class N extends Error{}class q extends N{}class Y extends N{constructor(l){super(l),this.excPtr=l;const u=Vu(l);this.name=u[0],this.message=u[1]}}(()=>{var a=new Int16Array(1),l=new Int8Array(a.buffer);if(a[0]=25459,l[0]!==115||l[1]!==99)throw"Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)"})();function ie(a){Object.getOwnPropertyDescriptor(t,a)||Object.defineProperty(t,a,{configurable:!0,set(){ht(`Attempt to set \`Module.${a}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`)}})}function B(a){return()=>R(!1,`call to '${a}' via reference taken before Wasm module initialization`)}function te(a){Object.getOwnPropertyDescriptor(t,a)&&ht(`\`Module.${a}\` was supplied but \`${a}\` not included in INCOMING_MODULE_JS_API`)}function le(a){return a==="FS_createPath"||a==="FS_createDataFile"||a==="FS_createPreloadedFile"||a==="FS_unlink"||a==="addRunDependency"||a==="FS_createLazyFile"||a==="FS_createDevice"||a==="removeRunDependency"}function re(a,l){typeof globalThis<"u"&&!Object.getOwnPropertyDescriptor(globalThis,a)&&Object.defineProperty(globalThis,a,{configurable:!0,get(){l()}})}function Me(a,l){re(a,()=>{Le(`\`${a}\` is not longer defined by emscripten. ${l}`)})}Me("buffer","Please use HEAP8.buffer or wasmMemory.buffer"),Me("asm","Please use wasmExports instead");function ue(a){re(a,()=>{var l=`\`${a}\` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line`,u=a;u.startsWith("_")||(u="$"+a),l+=` (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='${u}')`,le(a)&&(l+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),Le(l)}),pe(a)}function pe(a){Object.getOwnPropertyDescriptor(t,a)||Object.defineProperty(t,a,{configurable:!0,get(){var l=`'${a}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;le(a)&&(l+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),ht(l)}})}var ye,Ye,it,ee,Se,Be,Je,oe,Pe,Ft,lt,ce,Ee,he=!1;function Qe(){var a=it.buffer;ee=new Int8Array(a),Be=new Int16Array(a),Se=new Uint8Array(a),Je=new Uint16Array(a),oe=new Int32Array(a),Pe=new Uint32Array(a),Ft=new Float32Array(a),lt=new Float64Array(a),ce=new BigInt64Array(a),Ee=new BigUint64Array(a)}R(typeof Int32Array<"u"&&typeof Float64Array<"u"&&Int32Array.prototype.subarray!=null&&Int32Array.prototype.set!=null,"JS engine does not provide full typed array support");function Xe(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)ge(t.preRun.shift());ie("preRun"),be(me)}function et(){R(!he),he=!0,G(),!t.noFSInit&&!w.initialized&&w.init(),xr.__wasm_call_ctors(),w.ignorePermissions=!1}function _e(){if(G(),t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)Ve(t.postRun.shift());ie("postRun"),be(Oe)}var rt=0,gt=null,Et={},Ke=null;function at(a){rt++,t.monitorRunDependencies?.(rt),a?(R(!Et[a]),Et[a]=1,Ke===null&&typeof setInterval<"u"&&(Ke=setInterval(()=>{if(F){clearInterval(Ke),Ke=null;return}var l=!1;for(var u in Et)l||(l=!0,U("still waiting on run dependencies:")),U(`dependency: ${u}`);l&&U("(end of list)")},1e4))):U("warning: run dependency added without ID")}function X(a){if(rt--,t.monitorRunDependencies?.(rt),a?(R(Et[a]),delete Et[a]):U("warning: run dependency removed without ID"),rt==0&&(Ke!==null&&(clearInterval(Ke),Ke=null),gt)){var l=gt;gt=null,l()}}function ht(a){t.onAbort?.(a),a="Aborted("+a+")",U(a),F=!0;var l=new WebAssembly.RuntimeError(a);throw Ye?.(l),l}function ot(a,l){return(...u)=>{R(he,`native function \`${a}\` called before runtime initialization`);var p=xr[a];return R(p,`exported native function \`${a}\` not found`),R(u.length<=l,`native function \`${a}\` called with ${u.length} args but expects ${l}`),p(...u)}}var It;function ze(){return t.locateFile?_("mujoco.wasm"):""}function Gt(a){if(a==It&&I)return new Uint8Array(I);if(S)return S(a);throw"both async and sync fetching of the wasm failed"}async function ut(a){if(!I)try{var l=await g(a);return new Uint8Array(l)}catch{}return Gt(a)}async function mt(a,l){try{var u=await ut(a),p=await WebAssembly.instantiate(u,l);return p}catch(v){U(`failed to asynchronously prepare wasm: ${v}`),E(It)&&U(`warning: Loading from a file URI (${It}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`),ht(v)}}async function O(a,l,u){if(!a&&typeof WebAssembly.instantiateStreaming=="function"&&!E(l)&&!s)try{var p=fetch(l,{credentials:"same-origin"}),v=await WebAssembly.instantiateStreaming(p,u);return v}catch(M){U(`wasm streaming compile failed: ${M}`),U("falling back to ArrayBuffer instantiation")}return mt(l,u)}function C(){return{env:th,wasi_snapshot_preview1:th}}async function se(){function a(A,P){return xr=A.exports,it=xr.memory,R(it,"memory not found in wasm exports"),Qe(),xa=xr.__indirect_function_table,R(xa,"table not found in wasm exports"),hm(xr),X("wasm-instantiate"),xr}at("wasm-instantiate");var l=t;function u(A){return R(t===l,"the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"),l=null,a(A.instance)}var p=C();if(t.instantiateWasm)return new Promise((A,P)=>{try{t.instantiateWasm(p,(k,$)=>{A(a(k,$))})}catch(k){U(`Module.instantiateWasm callback failed with error: ${k}`),P(k)}});It??=ze();var v=await O(I,It,p),M=u(v);return M}class Re{name="ExitStatus";constructor(l){this.message=`Program terminated with exit(${l})`,this.status=l}}var be=a=>{for(;a.length>0;)a.shift()(t)},Oe=[],Ve=a=>Oe.push(a),me=[],ge=a=>me.push(a),Ue=!0,V=a=>(R(typeof a=="number"),a>>>=0,"0x"+a.toString(16).padStart(8,"0")),W=a=>Ku(a),H=()=>Zu(),Le=a=>{Le.shown||={},Le.shown[a]||(Le.shown[a]=1,s&&(a="warning: "+a),U(a))},Ie=typeof TextDecoder<"u"?new TextDecoder:void 0,De=(a,l=0,u=NaN)=>{for(var p=l+u,v=l;a[v]&&!(v>=p);)++v;if(v-l>16&&a.buffer&&Ie)return Ie.decode(a.subarray(l,v));for(var M="";l<v;){var A=a[l++];if(!(A&128)){M+=String.fromCharCode(A);continue}var P=a[l++]&63;if((A&224)==192){M+=String.fromCharCode((A&31)<<6|P);continue}var k=a[l++]&63;if((A&240)==224?A=(A&15)<<12|P<<6|k:((A&248)!=240&&Le("Invalid UTF-8 leading byte "+V(A)+" encountered when deserializing a UTF-8 string in wasm memory to a JS string!"),A=(A&7)<<18|P<<12|k<<6|a[l++]&63),A<65536)M+=String.fromCharCode(A);else{var $=A-65536;M+=String.fromCharCode(55296|$>>10,56320|$&1023)}}return M},tt=(a,l)=>(R(typeof a=="number",`UTF8ToString expects a number (got ${typeof a})`),a?De(Se,a,l):""),_t=(a,l,u,p)=>ht(`Assertion failed: ${tt(a)}, at: `+[l?tt(l):"unknown filename",u,p?tt(p):"unknown function"]),Te=[],qe=0,bt=a=>{var l=new Cn(a);return l.get_caught()||(l.set_caught(!0),qe--),l.set_rethrown(!1),Te.push(l),Aa(a),eh(a)},je=()=>{if(!Te.length)return 0;var a=Te[Te.length-1];return Aa(a.excPtr),a.excPtr},wt=0,Vt=()=>{Ae(0,0),R(Te.length>0);var a=Te.pop();jo(a.excPtr),wt=0};class Cn{constructor(l){this.excPtr=l,this.ptr=l-24}set_type(l){Pe[this.ptr+4>>2]=l}get_type(){return Pe[this.ptr+4>>2]}set_destructor(l){Pe[this.ptr+8>>2]=l}get_destructor(){return Pe[this.ptr+8>>2]}set_caught(l){l=l?1:0,ee[this.ptr+12]=l}get_caught(){return ee[this.ptr+12]!=0}set_rethrown(l){l=l?1:0,ee[this.ptr+13]=l}get_rethrown(){return ee[this.ptr+13]!=0}init(l,u){this.set_adjusted_ptr(0),this.set_type(l),this.set_destructor(u)}set_adjusted_ptr(l){Pe[this.ptr+16>>2]=l}get_adjusted_ptr(){return Pe[this.ptr+16>>2]}}var Di=a=>qu(a),Yi=a=>{var l=wt?.excPtr;if(!l)return Di(0),0;var u=new Cn(l);u.set_adjusted_ptr(l);var p=u.get_type();if(!p)return Di(0),l;for(var v of a){if(v===0||v===p)break;var M=u.ptr+16;if(Qu(v,p,M))return Di(v),l}return Di(p),l},Ms=()=>Yi([]),fr=a=>Yi([a]),pr=()=>{var a=Te.pop();a||ht("no exception to throw");var l=a.excPtr;throw a.get_rethrown()||(Te.push(a),a.set_rethrown(!0),a.set_caught(!1),qe++),wt=new Y(l),wt},En=a=>{if(a){var l=new Cn(a);Te.push(l),l.set_rethrown(!0),pr()}},Ki=(a,l,u)=>{var p=new Cn(a);throw p.init(l,u),wt=new Y(a),qe++,wt},Ur=()=>qe,Or=a=>{throw wt||(wt=new Y(a)),wt},Ut={isAbs:a=>a.charAt(0)==="/",splitPath:a=>{var l=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return l.exec(a).slice(1)},normalizeArray:(a,l)=>{for(var u=0,p=a.length-1;p>=0;p--){var v=a[p];v==="."?a.splice(p,1):v===".."?(a.splice(p,1),u++):u&&(a.splice(p,1),u--)}if(l)for(;u;u--)a.unshift("..");return a},normalize:a=>{var l=Ut.isAbs(a),u=a.slice(-1)==="/";return a=Ut.normalizeArray(a.split("/").filter(p=>!!p),!l).join("/"),!a&&!l&&(a="."),a&&u&&(a+="/"),(l?"/":"")+a},dirname:a=>{var l=Ut.splitPath(a),u=l[0],p=l[1];return!u&&!p?".":(p&&(p=p.slice(0,-1)),u+p)},basename:a=>a&&a.match(/([^\/]+|\/)\/*$/)[1],join:(...a)=>Ut.normalize(a.join("/")),join2:(a,l)=>Ut.normalize(a+"/"+l)},kr=()=>{if(s){var a=c("crypto");return l=>a.randomFillSync(l)}return l=>crypto.getRandomValues(l)},mr=a=>{(mr=kr())(a)},Bn={resolve:(...a)=>{for(var l="",u=!1,p=a.length-1;p>=-1&&!u;p--){var v=p>=0?a[p]:w.cwd();if(typeof v!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!v)return"";l=v+"/"+l,u=Ut.isAbs(v)}return l=Ut.normalizeArray(l.split("/").filter(M=>!!M),!u).join("/"),(u?"/":"")+l||"."},relative:(a,l)=>{a=Bn.resolve(a).slice(1),l=Bn.resolve(l).slice(1);function u($){for(var ae=0;ae<$.length&&$[ae]==="";ae++);for(var fe=$.length-1;fe>=0&&$[fe]==="";fe--);return ae>fe?[]:$.slice(ae,fe-ae+1)}for(var p=u(a.split("/")),v=u(l.split("/")),M=Math.min(p.length,v.length),A=M,P=0;P<M;P++)if(p[P]!==v[P]){A=P;break}for(var k=[],P=A;P<p.length;P++)k.push("..");return k=k.concat(v.slice(A)),k.join("/")}},_r=[],ii=a=>{for(var l=0,u=0;u<a.length;++u){var p=a.charCodeAt(u);p<=127?l++:p<=2047?l+=2:p>=55296&&p<=57343?(l+=4,++u):l+=3}return l},gr=(a,l,u,p)=>{if(R(typeof a=="string",`stringToUTF8Array expects a string (got ${typeof a})`),!(p>0))return 0;for(var v=u,M=u+p-1,A=0;A<a.length;++A){var P=a.codePointAt(A);if(P<=127){if(u>=M)break;l[u++]=P}else if(P<=2047){if(u+1>=M)break;l[u++]=192|P>>6,l[u++]=128|P&63}else if(P<=65535){if(u+2>=M)break;l[u++]=224|P>>12,l[u++]=128|P>>6&63,l[u++]=128|P&63}else{if(u+3>=M)break;P>1114111&&Le("Invalid Unicode code point "+V(P)+" encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF)."),l[u++]=240|P>>18,l[u++]=128|P>>12&63,l[u++]=128|P>>6&63,l[u++]=128|P&63,A++}}return l[u]=0,u-v},yn=(a,l,u)=>{var p=ii(a)+1,v=new Array(p),M=gr(a,v,0,v.length);return v.length=M,v},j=()=>{if(!_r.length){var a=null;if(s){var l=256,u=Buffer.alloc(l),p=0,v=process.stdin.fd;try{p=b.readSync(v,u,0,l)}catch(M){if(M.toString().includes("EOF"))p=0;else throw M}p>0&&(a=u.slice(0,p).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(a=window.prompt("Input: "),a!==null&&(a+=`
`));if(!a)return null;_r=yn(a)}return _r.shift()},Z={ttys:[],init(){},shutdown(){},register(a,l){Z.ttys[a]={input:[],output:[],ops:l},w.registerDevice(a,Z.stream_ops)},stream_ops:{open(a){var l=Z.ttys[a.node.rdev];if(!l)throw new w.ErrnoError(43);a.tty=l,a.seekable=!1},close(a){a.tty.ops.fsync(a.tty)},fsync(a){a.tty.ops.fsync(a.tty)},read(a,l,u,p,v){if(!a.tty||!a.tty.ops.get_char)throw new w.ErrnoError(60);for(var M=0,A=0;A<p;A++){var P;try{P=a.tty.ops.get_char(a.tty)}catch{throw new w.ErrnoError(29)}if(P===void 0&&M===0)throw new w.ErrnoError(6);if(P==null)break;M++,l[u+A]=P}return M&&(a.node.atime=Date.now()),M},write(a,l,u,p,v){if(!a.tty||!a.tty.ops.put_char)throw new w.ErrnoError(60);try{for(var M=0;M<p;M++)a.tty.ops.put_char(a.tty,l[u+M])}catch{throw new w.ErrnoError(29)}return p&&(a.node.mtime=a.node.ctime=Date.now()),M}},default_tty_ops:{get_char(a){return j()},put_char(a,l){l===null||l===10?(L(De(a.output)),a.output=[]):l!=0&&a.output.push(l)},fsync(a){a.output?.length>0&&(L(De(a.output)),a.output=[])},ioctl_tcgets(a){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(a,l,u){return 0},ioctl_tiocgwinsz(a){return[24,80]}},default_tty1_ops:{put_char(a,l){l===null||l===10?(U(De(a.output)),a.output=[]):l!=0&&a.output.push(l)},fsync(a){a.output?.length>0&&(U(De(a.output)),a.output=[])}}},de=a=>{ht("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported")},x={ops_table:null,mount(a){return x.createNode(null,"/",16895,0)},createNode(a,l,u,p){if(w.isBlkdev(u)||w.isFIFO(u))throw new w.ErrnoError(63);x.ops_table||={dir:{node:{getattr:x.node_ops.getattr,setattr:x.node_ops.setattr,lookup:x.node_ops.lookup,mknod:x.node_ops.mknod,rename:x.node_ops.rename,unlink:x.node_ops.unlink,rmdir:x.node_ops.rmdir,readdir:x.node_ops.readdir,symlink:x.node_ops.symlink},stream:{llseek:x.stream_ops.llseek}},file:{node:{getattr:x.node_ops.getattr,setattr:x.node_ops.setattr},stream:{llseek:x.stream_ops.llseek,read:x.stream_ops.read,write:x.stream_ops.write,mmap:x.stream_ops.mmap,msync:x.stream_ops.msync}},link:{node:{getattr:x.node_ops.getattr,setattr:x.node_ops.setattr,readlink:x.node_ops.readlink},stream:{}},chrdev:{node:{getattr:x.node_ops.getattr,setattr:x.node_ops.setattr},stream:w.chrdev_stream_ops}};var v=w.createNode(a,l,u,p);return w.isDir(v.mode)?(v.node_ops=x.ops_table.dir.node,v.stream_ops=x.ops_table.dir.stream,v.contents={}):w.isFile(v.mode)?(v.node_ops=x.ops_table.file.node,v.stream_ops=x.ops_table.file.stream,v.usedBytes=0,v.contents=null):w.isLink(v.mode)?(v.node_ops=x.ops_table.link.node,v.stream_ops=x.ops_table.link.stream):w.isChrdev(v.mode)&&(v.node_ops=x.ops_table.chrdev.node,v.stream_ops=x.ops_table.chrdev.stream),v.atime=v.mtime=v.ctime=Date.now(),a&&(a.contents[l]=v,a.atime=a.mtime=a.ctime=v.atime),v},getFileDataAsTypedArray(a){return a.contents?a.contents.subarray?a.contents.subarray(0,a.usedBytes):new Uint8Array(a.contents):new Uint8Array(0)},expandFileStorage(a,l){var u=a.contents?a.contents.length:0;if(!(u>=l)){var p=1024*1024;l=Math.max(l,u*(u<p?2:1.125)>>>0),u!=0&&(l=Math.max(l,256));var v=a.contents;a.contents=new Uint8Array(l),a.usedBytes>0&&a.contents.set(v.subarray(0,a.usedBytes),0)}},resizeFileStorage(a,l){if(a.usedBytes!=l)if(l==0)a.contents=null,a.usedBytes=0;else{var u=a.contents;a.contents=new Uint8Array(l),u&&a.contents.set(u.subarray(0,Math.min(l,a.usedBytes))),a.usedBytes=l}},node_ops:{getattr(a){var l={};return l.dev=w.isChrdev(a.mode)?a.id:1,l.ino=a.id,l.mode=a.mode,l.nlink=1,l.uid=0,l.gid=0,l.rdev=a.rdev,w.isDir(a.mode)?l.size=4096:w.isFile(a.mode)?l.size=a.usedBytes:w.isLink(a.mode)?l.size=a.link.length:l.size=0,l.atime=new Date(a.atime),l.mtime=new Date(a.mtime),l.ctime=new Date(a.ctime),l.blksize=4096,l.blocks=Math.ceil(l.size/l.blksize),l},setattr(a,l){for(const u of["mode","atime","mtime","ctime"])l[u]!=null&&(a[u]=l[u]);l.size!==void 0&&x.resizeFileStorage(a,l.size)},lookup(a,l){throw new w.ErrnoError(44)},mknod(a,l,u,p){return x.createNode(a,l,u,p)},rename(a,l,u){var p;try{p=w.lookupNode(l,u)}catch{}if(p){if(w.isDir(a.mode))for(var v in p.contents)throw new w.ErrnoError(55);w.hashRemoveNode(p)}delete a.parent.contents[a.name],l.contents[u]=a,a.name=u,l.ctime=l.mtime=a.parent.ctime=a.parent.mtime=Date.now()},unlink(a,l){delete a.contents[l],a.ctime=a.mtime=Date.now()},rmdir(a,l){var u=w.lookupNode(a,l);for(var p in u.contents)throw new w.ErrnoError(55);delete a.contents[l],a.ctime=a.mtime=Date.now()},readdir(a){return[".","..",...Object.keys(a.contents)]},symlink(a,l,u){var p=x.createNode(a,l,41471,0);return p.link=u,p},readlink(a){if(!w.isLink(a.mode))throw new w.ErrnoError(28);return a.link}},stream_ops:{read(a,l,u,p,v){var M=a.node.contents;if(v>=a.node.usedBytes)return 0;var A=Math.min(a.node.usedBytes-v,p);if(R(A>=0),A>8&&M.subarray)l.set(M.subarray(v,v+A),u);else for(var P=0;P<A;P++)l[u+P]=M[v+P];return A},write(a,l,u,p,v,M){if(R(!(l instanceof ArrayBuffer)),l.buffer===ee.buffer&&(M=!1),!p)return 0;var A=a.node;if(A.mtime=A.ctime=Date.now(),l.subarray&&(!A.contents||A.contents.subarray)){if(M)return R(v===0,"canOwn must imply no weird position inside the file"),A.contents=l.subarray(u,u+p),A.usedBytes=p,p;if(A.usedBytes===0&&v===0)return A.contents=l.slice(u,u+p),A.usedBytes=p,p;if(v+p<=A.usedBytes)return A.contents.set(l.subarray(u,u+p),v),p}if(x.expandFileStorage(A,v+p),A.contents.subarray&&l.subarray)A.contents.set(l.subarray(u,u+p),v);else for(var P=0;P<p;P++)A.contents[v+P]=l[u+P];return A.usedBytes=Math.max(A.usedBytes,v+p),p},llseek(a,l,u){var p=l;if(u===1?p+=a.position:u===2&&w.isFile(a.node.mode)&&(p+=a.node.usedBytes),p<0)throw new w.ErrnoError(28);return p},mmap(a,l,u,p,v){if(!w.isFile(a.node.mode))throw new w.ErrnoError(43);var M,A,P=a.node.contents;if(!(v&2)&&P&&P.buffer===ee.buffer)A=!1,M=P.byteOffset;else{if(A=!0,M=de(),!M)throw new w.ErrnoError(48);P&&((u>0||u+l<P.length)&&(P.subarray?P=P.subarray(u,u+l):P=Array.prototype.slice.call(P,u,u+l)),ee.set(P,M))}return{ptr:M,allocated:A}},msync(a,l,u,p,v){return x.stream_ops.write(a,l,0,p,u,!1),0}}},z=async a=>{var l=await g(a);return R(l,`Loading data file "${a}" failed (no arrayBuffer).`),new Uint8Array(l)},J=(...a)=>w.createDataFile(...a),Q=a=>{for(var l=a;;){if(!Et[a])return a;a=l+Math.random()}},ne=[],Ge=(a,l,u,p)=>{typeof Browser<"u"&&Browser.init();var v=!1;return ne.forEach(M=>{v||M.canHandle(l)&&(M.handle(a,l,u,p),v=!0)}),v},Ze=(a,l,u,p,v,M,A,P,k,$)=>{var ae=l?Bn.resolve(Ut.join2(a,l)):a,fe=Q(`cp ${ae}`);function xe(ve){function we(dt){$?.(),P||J(a,l,dt,p,v,k),M?.(),X(fe)}Ge(ve,ae,we,()=>{A?.(),X(fe)})||we(ve)}at(fe),typeof u=="string"?z(u).then(xe,A):xe(u)},Ne=a=>{var l={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},u=l[a];if(typeof u>"u")throw new Error(`Unknown file open mode: ${a}`);return u},We=(a,l)=>{var u=0;return a&&(u|=365),l&&(u|=146),u},nt=a=>tt(ju(a)),pt={EPERM:63,ENOENT:44,ESRCH:71,EINTR:27,EIO:29,ENXIO:60,E2BIG:1,ENOEXEC:45,EBADF:8,ECHILD:12,EAGAIN:6,EWOULDBLOCK:6,ENOMEM:48,EACCES:2,EFAULT:21,ENOTBLK:105,EBUSY:10,EEXIST:20,EXDEV:75,ENODEV:43,ENOTDIR:54,EISDIR:31,EINVAL:28,ENFILE:41,EMFILE:33,ENOTTY:59,ETXTBSY:74,EFBIG:22,ENOSPC:51,ESPIPE:70,EROFS:69,EMLINK:34,EPIPE:64,EDOM:18,ERANGE:68,ENOMSG:49,EIDRM:24,ECHRNG:106,EL2NSYNC:156,EL3HLT:107,EL3RST:108,ELNRNG:109,EUNATCH:110,ENOCSI:111,EL2HLT:112,EDEADLK:16,ENOLCK:46,EBADE:113,EBADR:114,EXFULL:115,ENOANO:104,EBADRQC:103,EBADSLT:102,EDEADLOCK:16,EBFONT:101,ENOSTR:100,ENODATA:116,ETIME:117,ENOSR:118,ENONET:119,ENOPKG:120,EREMOTE:121,ENOLINK:47,EADV:122,ESRMNT:123,ECOMM:124,EPROTO:65,EMULTIHOP:36,EDOTDOT:125,EBADMSG:9,ENOTUNIQ:126,EBADFD:127,EREMCHG:128,ELIBACC:129,ELIBBAD:130,ELIBSCN:131,ELIBMAX:132,ELIBEXEC:133,ENOSYS:52,ENOTEMPTY:55,ENAMETOOLONG:37,ELOOP:32,EOPNOTSUPP:138,EPFNOSUPPORT:139,ECONNRESET:15,ENOBUFS:42,EAFNOSUPPORT:5,EPROTOTYPE:67,ENOTSOCK:57,ENOPROTOOPT:50,ESHUTDOWN:140,ECONNREFUSED:14,EADDRINUSE:3,ECONNABORTED:13,ENETUNREACH:40,ENETDOWN:38,ETIMEDOUT:73,EHOSTDOWN:142,EHOSTUNREACH:23,EINPROGRESS:26,EALREADY:7,EDESTADDRREQ:17,EMSGSIZE:35,EPROTONOSUPPORT:66,ESOCKTNOSUPPORT:137,EADDRNOTAVAIL:4,ENETRESET:39,EISCONN:30,ENOTCONN:53,ETOOMANYREFS:141,EUSERS:136,EDQUOT:19,ESTALE:72,ENOTSUP:138,ENOMEDIUM:148,EILSEQ:25,EOVERFLOW:61,ECANCELED:11,ENOTRECOVERABLE:56,EOWNERDEAD:62,ESTRPIPE:135},w={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,readFiles:{},ErrnoError:class extends Error{name="ErrnoError";constructor(a){super(he?nt(a):""),this.errno=a;for(var l in pt)if(pt[l]===a){this.code=l;break}}},FSStream:class{shared={};get object(){return this.node}set object(a){this.node=a}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(a){this.shared.flags=a}get position(){return this.shared.position}set position(a){this.shared.position=a}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(a,l,u,p){a||(a=this),this.parent=a,this.mount=a.mount,this.id=w.nextInode++,this.name=l,this.mode=u,this.rdev=p,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(a){a?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(a){a?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return w.isDir(this.mode)}get isDevice(){return w.isChrdev(this.mode)}},lookupPath(a,l={}){if(!a)throw new w.ErrnoError(44);l.follow_mount??=!0,Ut.isAbs(a)||(a=w.cwd()+"/"+a);e:for(var u=0;u<40;u++){for(var p=a.split("/").filter($=>!!$),v=w.root,M="/",A=0;A<p.length;A++){var P=A===p.length-1;if(P&&l.parent)break;if(p[A]!=="."){if(p[A]===".."){if(M=Ut.dirname(M),w.isRoot(v)){a=M+"/"+p.slice(A+1).join("/");continue e}else v=v.parent;continue}M=Ut.join2(M,p[A]);try{v=w.lookupNode(v,p[A])}catch($){if($?.errno===44&&P&&l.noent_okay)return{path:M};throw $}if(w.isMountpoint(v)&&(!P||l.follow_mount)&&(v=v.mounted.root),w.isLink(v.mode)&&(!P||l.follow)){if(!v.node_ops.readlink)throw new w.ErrnoError(52);var k=v.node_ops.readlink(v);Ut.isAbs(k)||(k=Ut.dirname(M)+"/"+k),a=k+"/"+p.slice(A+1).join("/");continue e}}}return{path:M,node:v}}throw new w.ErrnoError(32)},getPath(a){for(var l;;){if(w.isRoot(a)){var u=a.mount.mountpoint;return l?u[u.length-1]!=="/"?`${u}/${l}`:u+l:u}l=l?`${a.name}/${l}`:a.name,a=a.parent}},hashName(a,l){for(var u=0,p=0;p<l.length;p++)u=(u<<5)-u+l.charCodeAt(p)|0;return(a+u>>>0)%w.nameTable.length},hashAddNode(a){var l=w.hashName(a.parent.id,a.name);a.name_next=w.nameTable[l],w.nameTable[l]=a},hashRemoveNode(a){var l=w.hashName(a.parent.id,a.name);if(w.nameTable[l]===a)w.nameTable[l]=a.name_next;else for(var u=w.nameTable[l];u;){if(u.name_next===a){u.name_next=a.name_next;break}u=u.name_next}},lookupNode(a,l){var u=w.mayLookup(a);if(u)throw new w.ErrnoError(u);for(var p=w.hashName(a.id,l),v=w.nameTable[p];v;v=v.name_next){var M=v.name;if(v.parent.id===a.id&&M===l)return v}return w.lookup(a,l)},createNode(a,l,u,p){R(typeof a=="object");var v=new w.FSNode(a,l,u,p);return w.hashAddNode(v),v},destroyNode(a){w.hashRemoveNode(a)},isRoot(a){return a===a.parent},isMountpoint(a){return!!a.mounted},isFile(a){return(a&61440)===32768},isDir(a){return(a&61440)===16384},isLink(a){return(a&61440)===40960},isChrdev(a){return(a&61440)===8192},isBlkdev(a){return(a&61440)===24576},isFIFO(a){return(a&61440)===4096},isSocket(a){return(a&49152)===49152},flagsToPermissionString(a){var l=["r","w","rw"][a&3];return a&512&&(l+="w"),l},nodePermissions(a,l){return w.ignorePermissions?0:l.includes("r")&&!(a.mode&292)||l.includes("w")&&!(a.mode&146)||l.includes("x")&&!(a.mode&73)?2:0},mayLookup(a){if(!w.isDir(a.mode))return 54;var l=w.nodePermissions(a,"x");return l||(a.node_ops.lookup?0:2)},mayCreate(a,l){if(!w.isDir(a.mode))return 54;try{var u=w.lookupNode(a,l);return 20}catch{}return w.nodePermissions(a,"wx")},mayDelete(a,l,u){var p;try{p=w.lookupNode(a,l)}catch(M){return M.errno}var v=w.nodePermissions(a,"wx");if(v)return v;if(u){if(!w.isDir(p.mode))return 54;if(w.isRoot(p)||w.getPath(p)===w.cwd())return 10}else if(w.isDir(p.mode))return 31;return 0},mayOpen(a,l){return a?w.isLink(a.mode)?32:w.isDir(a.mode)&&(w.flagsToPermissionString(l)!=="r"||l&576)?31:w.nodePermissions(a,w.flagsToPermissionString(l)):44},checkOpExists(a,l){if(!a)throw new w.ErrnoError(l);return a},MAX_OPEN_FDS:4096,nextfd(){for(var a=0;a<=w.MAX_OPEN_FDS;a++)if(!w.streams[a])return a;throw new w.ErrnoError(33)},getStreamChecked(a){var l=w.getStream(a);if(!l)throw new w.ErrnoError(8);return l},getStream:a=>w.streams[a],createStream(a,l=-1){return R(l>=-1),a=Object.assign(new w.FSStream,a),l==-1&&(l=w.nextfd()),a.fd=l,w.streams[l]=a,a},closeStream(a){w.streams[a]=null},dupStream(a,l=-1){var u=w.createStream(a,l);return u.stream_ops?.dup?.(u),u},doSetAttr(a,l,u){var p=a?.stream_ops.setattr,v=p?a:l;p??=l.node_ops.setattr,w.checkOpExists(p,63),p(v,u)},chrdev_stream_ops:{open(a){var l=w.getDevice(a.node.rdev);a.stream_ops=l.stream_ops,a.stream_ops.open?.(a)},llseek(){throw new w.ErrnoError(70)}},major:a=>a>>8,minor:a=>a&255,makedev:(a,l)=>a<<8|l,registerDevice(a,l){w.devices[a]={stream_ops:l}},getDevice:a=>w.devices[a],getMounts(a){for(var l=[],u=[a];u.length;){var p=u.pop();l.push(p),u.push(...p.mounts)}return l},syncfs(a,l){typeof a=="function"&&(l=a,a=!1),w.syncFSRequests++,w.syncFSRequests>1&&U(`warning: ${w.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var u=w.getMounts(w.root.mount),p=0;function v(A){return R(w.syncFSRequests>0),w.syncFSRequests--,l(A)}function M(A){if(A)return M.errored?void 0:(M.errored=!0,v(A));++p>=u.length&&v(null)}u.forEach(A=>{if(!A.type.syncfs)return M(null);A.type.syncfs(A,a,M)})},mount(a,l,u){if(typeof a=="string")throw a;var p=u==="/",v=!u,M;if(p&&w.root)throw new w.ErrnoError(10);if(!p&&!v){var A=w.lookupPath(u,{follow_mount:!1});if(u=A.path,M=A.node,w.isMountpoint(M))throw new w.ErrnoError(10);if(!w.isDir(M.mode))throw new w.ErrnoError(54)}var P={type:a,opts:l,mountpoint:u,mounts:[]},k=a.mount(P);return k.mount=P,P.root=k,p?w.root=k:M&&(M.mounted=P,M.mount&&M.mount.mounts.push(P)),k},unmount(a){var l=w.lookupPath(a,{follow_mount:!1});if(!w.isMountpoint(l.node))throw new w.ErrnoError(28);var u=l.node,p=u.mounted,v=w.getMounts(p);Object.keys(w.nameTable).forEach(A=>{for(var P=w.nameTable[A];P;){var k=P.name_next;v.includes(P.mount)&&w.destroyNode(P),P=k}}),u.mounted=null;var M=u.mount.mounts.indexOf(p);R(M!==-1),u.mount.mounts.splice(M,1)},lookup(a,l){return a.node_ops.lookup(a,l)},mknod(a,l,u){var p=w.lookupPath(a,{parent:!0}),v=p.node,M=Ut.basename(a);if(!M)throw new w.ErrnoError(28);if(M==="."||M==="..")throw new w.ErrnoError(20);var A=w.mayCreate(v,M);if(A)throw new w.ErrnoError(A);if(!v.node_ops.mknod)throw new w.ErrnoError(63);return v.node_ops.mknod(v,M,l,u)},statfs(a){return w.statfsNode(w.lookupPath(a,{follow:!0}).node)},statfsStream(a){return w.statfsNode(a.node)},statfsNode(a){var l={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:w.nextInode,ffree:w.nextInode-1,fsid:42,flags:2,namelen:255};return a.node_ops.statfs&&Object.assign(l,a.node_ops.statfs(a.mount.opts.root)),l},create(a,l=438){return l&=4095,l|=32768,w.mknod(a,l,0)},mkdir(a,l=511){return l&=1023,l|=16384,w.mknod(a,l,0)},mkdirTree(a,l){var u=a.split("/"),p="";for(var v of u)if(v){(p||Ut.isAbs(a))&&(p+="/"),p+=v;try{w.mkdir(p,l)}catch(M){if(M.errno!=20)throw M}}},mkdev(a,l,u){return typeof u>"u"&&(u=l,l=438),l|=8192,w.mknod(a,l,u)},symlink(a,l){if(!Bn.resolve(a))throw new w.ErrnoError(44);var u=w.lookupPath(l,{parent:!0}),p=u.node;if(!p)throw new w.ErrnoError(44);var v=Ut.basename(l),M=w.mayCreate(p,v);if(M)throw new w.ErrnoError(M);if(!p.node_ops.symlink)throw new w.ErrnoError(63);return p.node_ops.symlink(p,v,a)},rename(a,l){var u=Ut.dirname(a),p=Ut.dirname(l),v=Ut.basename(a),M=Ut.basename(l),A,P,k;if(A=w.lookupPath(a,{parent:!0}),P=A.node,A=w.lookupPath(l,{parent:!0}),k=A.node,!P||!k)throw new w.ErrnoError(44);if(P.mount!==k.mount)throw new w.ErrnoError(75);var $=w.lookupNode(P,v),ae=Bn.relative(a,p);if(ae.charAt(0)!==".")throw new w.ErrnoError(28);if(ae=Bn.relative(l,u),ae.charAt(0)!==".")throw new w.ErrnoError(55);var fe;try{fe=w.lookupNode(k,M)}catch{}if($!==fe){var xe=w.isDir($.mode),ve=w.mayDelete(P,v,xe);if(ve)throw new w.ErrnoError(ve);if(ve=fe?w.mayDelete(k,M,xe):w.mayCreate(k,M),ve)throw new w.ErrnoError(ve);if(!P.node_ops.rename)throw new w.ErrnoError(63);if(w.isMountpoint($)||fe&&w.isMountpoint(fe))throw new w.ErrnoError(10);if(k!==P&&(ve=w.nodePermissions(P,"w"),ve))throw new w.ErrnoError(ve);w.hashRemoveNode($);try{P.node_ops.rename($,k,M),$.parent=k}catch(we){throw we}finally{w.hashAddNode($)}}},rmdir(a){var l=w.lookupPath(a,{parent:!0}),u=l.node,p=Ut.basename(a),v=w.lookupNode(u,p),M=w.mayDelete(u,p,!0);if(M)throw new w.ErrnoError(M);if(!u.node_ops.rmdir)throw new w.ErrnoError(63);if(w.isMountpoint(v))throw new w.ErrnoError(10);u.node_ops.rmdir(u,p),w.destroyNode(v)},readdir(a){var l=w.lookupPath(a,{follow:!0}),u=l.node,p=w.checkOpExists(u.node_ops.readdir,54);return p(u)},unlink(a){var l=w.lookupPath(a,{parent:!0}),u=l.node;if(!u)throw new w.ErrnoError(44);var p=Ut.basename(a),v=w.lookupNode(u,p),M=w.mayDelete(u,p,!1);if(M)throw new w.ErrnoError(M);if(!u.node_ops.unlink)throw new w.ErrnoError(63);if(w.isMountpoint(v))throw new w.ErrnoError(10);u.node_ops.unlink(u,p),w.destroyNode(v)},readlink(a){var l=w.lookupPath(a),u=l.node;if(!u)throw new w.ErrnoError(44);if(!u.node_ops.readlink)throw new w.ErrnoError(28);return u.node_ops.readlink(u)},stat(a,l){var u=w.lookupPath(a,{follow:!l}),p=u.node,v=w.checkOpExists(p.node_ops.getattr,63);return v(p)},fstat(a){var l=w.getStreamChecked(a),u=l.node,p=l.stream_ops.getattr,v=p?l:u;return p??=u.node_ops.getattr,w.checkOpExists(p,63),p(v)},lstat(a){return w.stat(a,!0)},doChmod(a,l,u,p){w.doSetAttr(a,l,{mode:u&4095|l.mode&-4096,ctime:Date.now(),dontFollow:p})},chmod(a,l,u){var p;if(typeof a=="string"){var v=w.lookupPath(a,{follow:!u});p=v.node}else p=a;w.doChmod(null,p,l,u)},lchmod(a,l){w.chmod(a,l,!0)},fchmod(a,l){var u=w.getStreamChecked(a);w.doChmod(u,u.node,l,!1)},doChown(a,l,u){w.doSetAttr(a,l,{timestamp:Date.now(),dontFollow:u})},chown(a,l,u,p){var v;if(typeof a=="string"){var M=w.lookupPath(a,{follow:!p});v=M.node}else v=a;w.doChown(null,v,p)},lchown(a,l,u){w.chown(a,l,u,!0)},fchown(a,l,u){var p=w.getStreamChecked(a);w.doChown(p,p.node,!1)},doTruncate(a,l,u){if(w.isDir(l.mode))throw new w.ErrnoError(31);if(!w.isFile(l.mode))throw new w.ErrnoError(28);var p=w.nodePermissions(l,"w");if(p)throw new w.ErrnoError(p);w.doSetAttr(a,l,{size:u,timestamp:Date.now()})},truncate(a,l){if(l<0)throw new w.ErrnoError(28);var u;if(typeof a=="string"){var p=w.lookupPath(a,{follow:!0});u=p.node}else u=a;w.doTruncate(null,u,l)},ftruncate(a,l){var u=w.getStreamChecked(a);if(l<0||(u.flags&2097155)===0)throw new w.ErrnoError(28);w.doTruncate(u,u.node,l)},utime(a,l,u){var p=w.lookupPath(a,{follow:!0}),v=p.node,M=w.checkOpExists(v.node_ops.setattr,63);M(v,{atime:l,mtime:u})},open(a,l,u=438){if(a==="")throw new w.ErrnoError(44);l=typeof l=="string"?Ne(l):l,l&64?u=u&4095|32768:u=0;var p,v;if(typeof a=="object")p=a;else{v=a.endsWith("/");var M=w.lookupPath(a,{follow:!(l&131072),noent_okay:!0});p=M.node,a=M.path}var A=!1;if(l&64)if(p){if(l&128)throw new w.ErrnoError(20)}else{if(v)throw new w.ErrnoError(31);p=w.mknod(a,u|511,0),A=!0}if(!p)throw new w.ErrnoError(44);if(w.isChrdev(p.mode)&&(l&=-513),l&65536&&!w.isDir(p.mode))throw new w.ErrnoError(54);if(!A){var P=w.mayOpen(p,l);if(P)throw new w.ErrnoError(P)}l&512&&!A&&w.truncate(p,0),l&=-131713;var k=w.createStream({node:p,path:w.getPath(p),flags:l,seekable:!0,position:0,stream_ops:p.stream_ops,ungotten:[],error:!1});return k.stream_ops.open&&k.stream_ops.open(k),A&&w.chmod(p,u&511),t.logReadFiles&&!(l&1)&&(a in w.readFiles||(w.readFiles[a]=1)),k},close(a){if(w.isClosed(a))throw new w.ErrnoError(8);a.getdents&&(a.getdents=null);try{a.stream_ops.close&&a.stream_ops.close(a)}catch(l){throw l}finally{w.closeStream(a.fd)}a.fd=null},isClosed(a){return a.fd===null},llseek(a,l,u){if(w.isClosed(a))throw new w.ErrnoError(8);if(!a.seekable||!a.stream_ops.llseek)throw new w.ErrnoError(70);if(u!=0&&u!=1&&u!=2)throw new w.ErrnoError(28);return a.position=a.stream_ops.llseek(a,l,u),a.ungotten=[],a.position},read(a,l,u,p,v){if(R(u>=0),p<0||v<0)throw new w.ErrnoError(28);if(w.isClosed(a))throw new w.ErrnoError(8);if((a.flags&2097155)===1)throw new w.ErrnoError(8);if(w.isDir(a.node.mode))throw new w.ErrnoError(31);if(!a.stream_ops.read)throw new w.ErrnoError(28);var M=typeof v<"u";if(!M)v=a.position;else if(!a.seekable)throw new w.ErrnoError(70);var A=a.stream_ops.read(a,l,u,p,v);return M||(a.position+=A),A},write(a,l,u,p,v,M){if(R(u>=0),p<0||v<0)throw new w.ErrnoError(28);if(w.isClosed(a))throw new w.ErrnoError(8);if((a.flags&2097155)===0)throw new w.ErrnoError(8);if(w.isDir(a.node.mode))throw new w.ErrnoError(31);if(!a.stream_ops.write)throw new w.ErrnoError(28);a.seekable&&a.flags&1024&&w.llseek(a,0,2);var A=typeof v<"u";if(!A)v=a.position;else if(!a.seekable)throw new w.ErrnoError(70);var P=a.stream_ops.write(a,l,u,p,v,M);return A||(a.position+=P),P},mmap(a,l,u,p,v){if((p&2)!==0&&(v&2)===0&&(a.flags&2097155)!==2)throw new w.ErrnoError(2);if((a.flags&2097155)===1)throw new w.ErrnoError(2);if(!a.stream_ops.mmap)throw new w.ErrnoError(43);if(!l)throw new w.ErrnoError(28);return a.stream_ops.mmap(a,l,u,p,v)},msync(a,l,u,p,v){return R(u>=0),a.stream_ops.msync?a.stream_ops.msync(a,l,u,p,v):0},ioctl(a,l,u){if(!a.stream_ops.ioctl)throw new w.ErrnoError(59);return a.stream_ops.ioctl(a,l,u)},readFile(a,l={}){if(l.flags=l.flags||0,l.encoding=l.encoding||"binary",l.encoding!=="utf8"&&l.encoding!=="binary")throw new Error(`Invalid encoding type "${l.encoding}"`);var u=w.open(a,l.flags),p=w.stat(a),v=p.size,M=new Uint8Array(v);return w.read(u,M,0,v,0),l.encoding==="utf8"&&(M=De(M)),w.close(u),M},writeFile(a,l,u={}){u.flags=u.flags||577;var p=w.open(a,u.flags,u.mode);if(typeof l=="string"&&(l=new Uint8Array(yn(l))),ArrayBuffer.isView(l))w.write(p,l,0,l.byteLength,void 0,u.canOwn);else throw new Error("Unsupported data type");w.close(p)},cwd:()=>w.currentPath,chdir(a){var l=w.lookupPath(a,{follow:!0});if(l.node===null)throw new w.ErrnoError(44);if(!w.isDir(l.node.mode))throw new w.ErrnoError(54);var u=w.nodePermissions(l.node,"x");if(u)throw new w.ErrnoError(u);w.currentPath=l.path},createDefaultDirectories(){w.mkdir("/tmp"),w.mkdir("/home"),w.mkdir("/home/web_user")},createDefaultDevices(){w.mkdir("/dev"),w.registerDevice(w.makedev(1,3),{read:()=>0,write:(p,v,M,A,P)=>A,llseek:()=>0}),w.mkdev("/dev/null",w.makedev(1,3)),Z.register(w.makedev(5,0),Z.default_tty_ops),Z.register(w.makedev(6,0),Z.default_tty1_ops),w.mkdev("/dev/tty",w.makedev(5,0)),w.mkdev("/dev/tty1",w.makedev(6,0));var a=new Uint8Array(1024),l=0,u=()=>(l===0&&(mr(a),l=a.byteLength),a[--l]);w.createDevice("/dev","random",u),w.createDevice("/dev","urandom",u),w.mkdir("/dev/shm"),w.mkdir("/dev/shm/tmp")},createSpecialDirectories(){w.mkdir("/proc");var a=w.mkdir("/proc/self");w.mkdir("/proc/self/fd"),w.mount({mount(){var l=w.createNode(a,"fd",16895,73);return l.stream_ops={llseek:x.stream_ops.llseek},l.node_ops={lookup(u,p){var v=+p,M=w.getStreamChecked(v),A={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>M.path},id:v+1};return A.parent=A,A},readdir(){return Array.from(w.streams.entries()).filter(([u,p])=>p).map(([u,p])=>u.toString())}},l}},{},"/proc/self/fd")},createStandardStreams(a,l,u){a?w.createDevice("/dev","stdin",a):w.symlink("/dev/tty","/dev/stdin"),l?w.createDevice("/dev","stdout",null,l):w.symlink("/dev/tty","/dev/stdout"),u?w.createDevice("/dev","stderr",null,u):w.symlink("/dev/tty1","/dev/stderr");var p=w.open("/dev/stdin",0),v=w.open("/dev/stdout",1),M=w.open("/dev/stderr",1);R(p.fd===0,`invalid handle for stdin (${p.fd})`),R(v.fd===1,`invalid handle for stdout (${v.fd})`),R(M.fd===2,`invalid handle for stderr (${M.fd})`)},staticInit(){w.nameTable=new Array(4096),w.mount(x,{},"/"),w.createDefaultDirectories(),w.createDefaultDevices(),w.createSpecialDirectories(),w.filesystems={MEMFS:x}},init(a,l,u){R(!w.initialized,"FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"),w.initialized=!0,a??=t.stdin,l??=t.stdout,u??=t.stderr,w.createStandardStreams(a,l,u)},quit(){w.initialized=!1,Wo(0);for(var a of w.streams)a&&w.close(a)},findObject(a,l){var u=w.analyzePath(a,l);return u.exists?u.object:null},analyzePath(a,l){try{var u=w.lookupPath(a,{follow:!l});a=u.path}catch{}var p={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var u=w.lookupPath(a,{parent:!0});p.parentExists=!0,p.parentPath=u.path,p.parentObject=u.node,p.name=Ut.basename(a),u=w.lookupPath(a,{follow:!l}),p.exists=!0,p.path=u.path,p.object=u.node,p.name=u.node.name,p.isRoot=u.path==="/"}catch(v){p.error=v.errno}return p},createPath(a,l,u,p){a=typeof a=="string"?a:w.getPath(a);for(var v=l.split("/").reverse();v.length;){var M=v.pop();if(M){var A=Ut.join2(a,M);try{w.mkdir(A)}catch(P){if(P.errno!=20)throw P}a=A}}return A},createFile(a,l,u,p,v){var M=Ut.join2(typeof a=="string"?a:w.getPath(a),l),A=We(p,v);return w.create(M,A)},createDataFile(a,l,u,p,v,M){var A=l;a&&(a=typeof a=="string"?a:w.getPath(a),A=l?Ut.join2(a,l):a);var P=We(p,v),k=w.create(A,P);if(u){if(typeof u=="string"){for(var $=new Array(u.length),ae=0,fe=u.length;ae<fe;++ae)$[ae]=u.charCodeAt(ae);u=$}w.chmod(k,P|146);var xe=w.open(k,577);w.write(xe,u,0,u.length,0,M),w.close(xe),w.chmod(k,P)}},createDevice(a,l,u,p){var v=Ut.join2(typeof a=="string"?a:w.getPath(a),l),M=We(!!u,!!p);w.createDevice.major??=64;var A=w.makedev(w.createDevice.major++,0);return w.registerDevice(A,{open(P){P.seekable=!1},close(P){p?.buffer?.length&&p(10)},read(P,k,$,ae,fe){for(var xe=0,ve=0;ve<ae;ve++){var we;try{we=u()}catch{throw new w.ErrnoError(29)}if(we===void 0&&xe===0)throw new w.ErrnoError(6);if(we==null)break;xe++,k[$+ve]=we}return xe&&(P.node.atime=Date.now()),xe},write(P,k,$,ae,fe){for(var xe=0;xe<ae;xe++)try{p(k[$+xe])}catch{throw new w.ErrnoError(29)}return ae&&(P.node.mtime=P.node.ctime=Date.now()),xe}}),w.mkdev(v,M,A)},forceLoadFile(a){if(a.isDevice||a.isFolder||a.link||a.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{a.contents=S(a.url),a.usedBytes=a.contents.length}catch{throw new w.ErrnoError(29)}},createLazyFile(a,l,u,p,v){class M{lengthKnown=!1;chunks=[];get(ve){if(!(ve>this.length-1||ve<0)){var we=ve%this.chunkSize,dt=ve/this.chunkSize|0;return this.getter(dt)[we]}}setDataGetter(ve){this.getter=ve}cacheLength(){var ve=new XMLHttpRequest;if(ve.open("HEAD",u,!1),ve.send(null),!(ve.status>=200&&ve.status<300||ve.status===304))throw new Error("Couldn't load "+u+". Status: "+ve.status);var we=Number(ve.getResponseHeader("Content-length")),dt,Ct=(dt=ve.getResponseHeader("Accept-Ranges"))&&dt==="bytes",At=(dt=ve.getResponseHeader("Content-Encoding"))&&dt==="gzip",$t=1024*1024;Ct||($t=we);var Bt=(cn,Pn)=>{if(cn>Pn)throw new Error("invalid range ("+cn+", "+Pn+") or no bytes requested!");if(Pn>we-1)throw new Error("only "+we+" bytes available! programmer error!");var Yt=new XMLHttpRequest;if(Yt.open("GET",u,!1),we!==$t&&Yt.setRequestHeader("Range","bytes="+cn+"-"+Pn),Yt.responseType="arraybuffer",Yt.overrideMimeType&&Yt.overrideMimeType("text/plain; charset=x-user-defined"),Yt.send(null),!(Yt.status>=200&&Yt.status<300||Yt.status===304))throw new Error("Couldn't load "+u+". Status: "+Yt.status);return Yt.response!==void 0?new Uint8Array(Yt.response||[]):yn(Yt.responseText||"")},wn=this;wn.setDataGetter(cn=>{var Pn=cn*$t,Yt=(cn+1)*$t-1;if(Yt=Math.min(Yt,we-1),typeof wn.chunks[cn]>"u"&&(wn.chunks[cn]=Bt(Pn,Yt)),typeof wn.chunks[cn]>"u")throw new Error("doXHR failed!");return wn.chunks[cn]}),(At||!we)&&($t=we=1,we=this.getter(0).length,$t=we,L("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=we,this._chunkSize=$t,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!r)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var A=new M,P={isDevice:!1,contents:A}}else var P={isDevice:!1,url:u};var k=w.createFile(a,l,P,p,v);P.contents?k.contents=P.contents:P.url&&(k.contents=null,k.url=P.url),Object.defineProperties(k,{usedBytes:{get:function(){return this.contents.length}}});var $={},ae=Object.keys(k.stream_ops);ae.forEach(xe=>{var ve=k.stream_ops[xe];$[xe]=(...we)=>(w.forceLoadFile(k),ve(...we))});function fe(xe,ve,we,dt,Ct){var At=xe.node.contents;if(Ct>=At.length)return 0;var $t=Math.min(At.length-Ct,dt);if(R($t>=0),At.slice)for(var Bt=0;Bt<$t;Bt++)ve[we+Bt]=At[Ct+Bt];else for(var Bt=0;Bt<$t;Bt++)ve[we+Bt]=At.get(Ct+Bt);return $t}return $.read=(xe,ve,we,dt,Ct)=>(w.forceLoadFile(k),fe(xe,ve,we,dt,Ct)),$.mmap=(xe,ve,we,dt,Ct)=>{w.forceLoadFile(k);var At=de();if(!At)throw new w.ErrnoError(48);return fe(xe,ee,At,ve,we),{ptr:At,allocated:!0}},k.stream_ops=$,k},absolutePath(){ht("FS.absolutePath has been removed; use PATH_FS.resolve instead")},createFolder(){ht("FS.createFolder has been removed; use FS.mkdir instead")},createLink(){ht("FS.createLink has been removed; use FS.symlink instead")},joinPath(){ht("FS.joinPath has been removed; use PATH.join instead")},mmapAlloc(){ht("FS.mmapAlloc has been replaced by the top level function mmapAlloc")},standardizePath(){ht("FS.standardizePath has been removed; use PATH.normalize instead")}},He={DEFAULT_POLLMASK:5,calculateAt(a,l,u){if(Ut.isAbs(l))return l;var p;if(a===-100)p=w.cwd();else{var v=He.getStreamFromFD(a);p=v.path}if(l.length==0){if(!u)throw new w.ErrnoError(44);return p}return p+"/"+l},writeStat(a,l){oe[a>>2]=l.dev,oe[a+4>>2]=l.mode,Pe[a+8>>2]=l.nlink,oe[a+12>>2]=l.uid,oe[a+16>>2]=l.gid,oe[a+20>>2]=l.rdev,ce[a+24>>3]=BigInt(l.size),oe[a+32>>2]=4096,oe[a+36>>2]=l.blocks;var u=l.atime.getTime(),p=l.mtime.getTime(),v=l.ctime.getTime();return ce[a+40>>3]=BigInt(Math.floor(u/1e3)),Pe[a+48>>2]=u%1e3*1e3*1e3,ce[a+56>>3]=BigInt(Math.floor(p/1e3)),Pe[a+64>>2]=p%1e3*1e3*1e3,ce[a+72>>3]=BigInt(Math.floor(v/1e3)),Pe[a+80>>2]=v%1e3*1e3*1e3,ce[a+88>>3]=BigInt(l.ino),0},writeStatFs(a,l){oe[a+4>>2]=l.bsize,oe[a+40>>2]=l.bsize,oe[a+8>>2]=l.blocks,oe[a+12>>2]=l.bfree,oe[a+16>>2]=l.bavail,oe[a+20>>2]=l.files,oe[a+24>>2]=l.ffree,oe[a+28>>2]=l.fsid,oe[a+44>>2]=l.flags,oe[a+36>>2]=l.namelen},doMsync(a,l,u,p,v){if(!w.isFile(l.node.mode))throw new w.ErrnoError(43);if(p&2)return 0;var M=Se.slice(a,a+u);w.msync(l,M,v,u,p)},getStreamFromFD(a){var l=w.getStreamChecked(a);return l},varargs:void 0,getStr(a){var l=tt(a);return l}};function Dt(a,l,u){try{var p=He.getStreamFromFD(a);if(R(!u),p.fd===l)return-28;if(l<0||l>=w.MAX_OPEN_FDS)return-8;var v=w.getStream(l);return v&&w.close(v),w.dupStream(p,l).fd}catch(M){if(typeof w>"u"||M.name!=="ErrnoError")throw M;return-M.errno}}var Zt=()=>{R(He.varargs!=null);var a=oe[+He.varargs>>2];return He.varargs+=4,a},Ot=Zt;function Wt(a,l,u){He.varargs=u;try{var p=He.getStreamFromFD(a);switch(l){case 0:{var v=Zt();if(v<0)return-28;for(;w.streams[v];)v++;var M;return M=w.dupStream(p,v),M.fd}case 1:case 2:return 0;case 3:return p.flags;case 4:{var v=Zt();return p.flags|=v,0}case 12:{var v=Ot(),A=0;return Be[v+A>>1]=2,0}case 13:case 14:return 0}return-28}catch(P){if(typeof w>"u"||P.name!=="ErrnoError")throw P;return-P.errno}}function mn(a,l){try{return He.writeStat(l,w.fstat(a))}catch(u){if(typeof w>"u"||u.name!=="ErrnoError")throw u;return-u.errno}}function st(a,l,u){He.varargs=u;try{var p=He.getStreamFromFD(a);switch(l){case 21509:return p.tty?0:-59;case 21505:{if(!p.tty)return-59;if(p.tty.ops.ioctl_tcgets){var v=p.tty.ops.ioctl_tcgets(p),M=Ot();oe[M>>2]=v.c_iflag||0,oe[M+4>>2]=v.c_oflag||0,oe[M+8>>2]=v.c_cflag||0,oe[M+12>>2]=v.c_lflag||0;for(var A=0;A<32;A++)ee[M+A+17]=v.c_cc[A]||0;return 0}return 0}case 21510:case 21511:case 21512:return p.tty?0:-59;case 21506:case 21507:case 21508:{if(!p.tty)return-59;if(p.tty.ops.ioctl_tcsets){for(var M=Ot(),P=oe[M>>2],k=oe[M+4>>2],$=oe[M+8>>2],ae=oe[M+12>>2],fe=[],A=0;A<32;A++)fe.push(ee[M+A+17]);return p.tty.ops.ioctl_tcsets(p.tty,l,{c_iflag:P,c_oflag:k,c_cflag:$,c_lflag:ae,c_cc:fe})}return 0}case 21519:{if(!p.tty)return-59;var M=Ot();return oe[M>>2]=0,0}case 21520:return p.tty?-28:-59;case 21531:{var M=Ot();return w.ioctl(p,l,M)}case 21523:{if(!p.tty)return-59;if(p.tty.ops.ioctl_tiocgwinsz){var xe=p.tty.ops.ioctl_tiocgwinsz(p.tty),M=Ot();Be[M>>1]=xe[0],Be[M+2>>1]=xe[1]}return 0}case 21524:return p.tty?0:-59;case 21515:return p.tty?0:-59;default:return-28}}catch(ve){if(typeof w>"u"||ve.name!=="ErrnoError")throw ve;return-ve.errno}}function bn(a,l){try{return a=He.getStr(a),He.writeStat(l,w.lstat(a))}catch(u){if(typeof w>"u"||u.name!=="ErrnoError")throw u;return-u.errno}}function kt(a,l,u,p){try{l=He.getStr(l);var v=p&256,M=p&4096;return p=p&-6401,R(!p,`unknown flags in __syscall_newfstatat: ${p}`),l=He.calculateAt(a,l,M),He.writeStat(u,v?w.lstat(l):w.stat(l))}catch(A){if(typeof w>"u"||A.name!=="ErrnoError")throw A;return-A.errno}}function Ni(a,l,u,p){He.varargs=p;try{l=He.getStr(l),l=He.calculateAt(a,l);var v=p?Zt():0;return w.open(l,u,v).fd}catch(M){if(typeof w>"u"||M.name!=="ErrnoError")throw M;return-M.errno}}function _n(a,l){try{return a=He.getStr(a),He.writeStat(l,w.stat(a))}catch(u){if(typeof w>"u"||u.name!=="ErrnoError")throw u;return-u.errno}}var Br=()=>ht("native code called abort()"),qt=a=>{for(var l="";;){var u=Se[a++];if(!u)return l;l+=String.fromCharCode(u)}},zn={},Tt={},tn={},xn=class extends Error{constructor(l){super(l),this.name="BindingError"}},ct=a=>{throw new xn(a)};function sn(a,l,u={}){var p=l.name;if(a||ct(`type "${p}" must have a positive integer typeid pointer`),Tt.hasOwnProperty(a)){if(u.ignoreDuplicateRegistrations)return;ct(`Cannot register type '${p}' twice`)}if(Tt[a]=l,delete tn[a],zn.hasOwnProperty(a)){var v=zn[a];delete zn[a],v.forEach(M=>M())}}function nn(a,l,u={}){if(l.argPackAdvance===void 0)throw new TypeError("registerType registeredInstance requires argPackAdvance");return sn(a,l,u)}var Es=(a,l,u)=>{switch(l){case 1:return u?p=>ee[p]:p=>Se[p];case 2:return u?p=>Be[p>>1]:p=>Je[p>>1];case 4:return u?p=>oe[p>>2]:p=>Pe[p>>2];case 8:return u?p=>ce[p>>3]:p=>Ee[p>>3];default:throw new TypeError(`invalid integer width (${l}): ${a}`)}},vr=a=>{if(a===null)return"null";var l=typeof a;return l==="object"||l==="array"||l==="function"?a.toString():""+a},vu=(a,l,u,p)=>{if(l<u||l>p)throw new TypeError(`Passing a number "${vr(l)}" from JS side to C/C++ side to an argument of type "${a}", which is outside the valid range [${u}, ${p}]!`)},c0=(a,l,u,p,v)=>{l=qt(l);const M=p===0n;let A=P=>P;if(M){const P=u*8;A=k=>BigInt.asUintN(P,k),v=A(v)}nn(a,{name:l,fromWireType:A,toWireType:(P,k)=>{if(typeof k=="number")k=BigInt(k);else if(typeof k!="bigint")throw new TypeError(`Cannot convert "${vr(k)}" to ${this.name}`);return vu(l,k,p,v),k},argPackAdvance:mi,readValueFromPointer:Es(l,u,!M),destructorFunction:null})},mi=8,u0=(a,l,u,p)=>{l=qt(l),nn(a,{name:l,fromWireType:function(v){return!!v},toWireType:function(v,M){return M?u:p},argPackAdvance:mi,readValueFromPointer:function(v){return this.fromWireType(Se[v])},destructorFunction:null})},h0=a=>({count:a.count,deleteScheduled:a.deleteScheduled,preservePointerOnDelete:a.preservePointerOnDelete,ptr:a.ptr,ptrType:a.ptrType,smartPtr:a.smartPtr,smartPtrType:a.smartPtrType}),No=a=>{function l(u){return u.$$.ptrType.registeredClass.name}ct(l(a)+" instance already deleted")},Fo=!1,yu=a=>{},d0=a=>{a.smartPtr?a.smartPtrType.rawDestructor(a.smartPtr):a.ptrType.registeredClass.rawDestructor(a.ptr)},bu=a=>{a.count.value-=1;var l=a.count.value===0;l&&d0(a)},xu=(a,l,u)=>{if(l===u)return a;if(u.baseClass===void 0)return null;var p=xu(a,l,u.baseClass);return p===null?null:u.downcast(p)},Su={},f0={},p0=(a,l)=>{for(l===void 0&&ct("ptr should not be undefined");a.baseClass;)l=a.upcast(l),a=a.baseClass;return l},m0=(a,l)=>(l=p0(a,l),f0[l]),_0=class extends Error{constructor(l){super(l),this.name="InternalError"}},pa=a=>{throw new _0(a)},ma=(a,l)=>{(!l.ptrType||!l.ptr)&&pa("makeClassHandle requires ptr and ptrType");var u=!!l.smartPtrType,p=!!l.smartPtr;return u!==p&&pa("Both smartPtrType and smartPtr must be specified"),l.count={value:1},ws(Object.create(a,{$$:{value:l,writable:!0}}))};function Mu(a){var l=this.getPointee(a);if(!l)return this.destructor(a),null;var u=m0(this.registeredClass,l);if(u!==void 0){if(u.$$.count.value===0)return u.$$.ptr=l,u.$$.smartPtr=a,u.clone();var p=u.clone();return this.destructor(a),p}function v(){return this.isSmartPointer?ma(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:l,smartPtrType:this,smartPtr:a}):ma(this.registeredClass.instancePrototype,{ptrType:this,ptr:a})}var M=this.registeredClass.getActualType(l),A=Su[M];if(!A)return v.call(this);var P;this.isConst?P=A.constPointerType:P=A.pointerType;var k=xu(l,this.registeredClass,P.registeredClass);return k===null?v.call(this):this.isSmartPointer?ma(P.registeredClass.instancePrototype,{ptrType:P,ptr:k,smartPtrType:this,smartPtr:a}):ma(P.registeredClass.instancePrototype,{ptrType:P,ptr:k})}var ws=a=>typeof FinalizationRegistry>"u"?(ws=l=>l,a):(Fo=new FinalizationRegistry(l=>{console.warn(l.leakWarning),bu(l.$$)}),ws=l=>{var u=l.$$,p=!!u.smartPtr;if(p){var v={$$:u},M=u.ptrType.registeredClass,A=new Error(`Embind found a leaked C++ instance ${M.name} <${V(u.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);"captureStackTrace"in Error&&Error.captureStackTrace(A,Mu),v.leakWarning=A.stack.replace(/^Error: /,""),Fo.register(l,v,l)}return l},yu=l=>Fo.unregister(l),ws(a)),g0=()=>{let a=_a.prototype;Object.assign(a,{isAliasOf(u){if(!(this instanceof _a)||!(u instanceof _a))return!1;var p=this.$$.ptrType.registeredClass,v=this.$$.ptr;u.$$=u.$$;for(var M=u.$$.ptrType.registeredClass,A=u.$$.ptr;p.baseClass;)v=p.upcast(v),p=p.baseClass;for(;M.baseClass;)A=M.upcast(A),M=M.baseClass;return p===M&&v===A},clone(){if(this.$$.ptr||No(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var u=ws(Object.create(Object.getPrototypeOf(this),{$$:{value:h0(this.$$)}}));return u.$$.count.value+=1,u.$$.deleteScheduled=!1,u},delete(){this.$$.ptr||No(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&ct("Object already scheduled for deletion"),yu(this),bu(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||No(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&ct("Object already scheduled for deletion"),this.$$.deleteScheduled=!0,this}});const l=Symbol.dispose;l&&(a[l]=a.delete)};function _a(){}var ga=(a,l)=>Object.defineProperty(l,"name",{value:a}),Uo=(a,l,u)=>{if(a[l].overloadTable===void 0){var p=a[l];a[l]=function(...v){return a[l].overloadTable.hasOwnProperty(v.length)||ct(`Function '${u}' called with an invalid number of arguments (${v.length}) - expects one of (${a[l].overloadTable})!`),a[l].overloadTable[v.length].apply(this,v)},a[l].overloadTable=[],a[l].overloadTable[p.argCount]=p}},Oo=(a,l,u)=>{t.hasOwnProperty(a)?((u===void 0||t[a].overloadTable!==void 0&&t[a].overloadTable[u]!==void 0)&&ct(`Cannot register public name '${a}' twice`),Uo(t,a,a),t[a].overloadTable.hasOwnProperty(u)&&ct(`Cannot register multiple overloads of a function with the same number of arguments (${u})!`),t[a].overloadTable[u]=l):(t[a]=l,t[a].argCount=u)},v0=48,y0=57,b0=a=>{R(typeof a=="string"),a=a.replace(/[^a-zA-Z0-9_]/g,"$");var l=a.charCodeAt(0);return l>=v0&&l<=y0?`_${a}`:a};function x0(a,l,u,p,v,M,A,P){this.name=a,this.constructor=l,this.instancePrototype=u,this.rawDestructor=p,this.baseClass=v,this.getActualType=M,this.upcast=A,this.downcast=P,this.pureVirtualFunctions=[]}var va=(a,l,u)=>{for(;l!==u;)l.upcast||ct(`Expected null or instance of ${u.name}, got an instance of ${l.name}`),a=l.upcast(a),l=l.baseClass;return a};function S0(a,l){if(l===null)return this.isReference&&ct(`null is not a valid ${this.name}`),0;l.$$||ct(`Cannot pass "${vr(l)}" as a ${this.name}`),l.$$.ptr||ct(`Cannot pass deleted object as a pointer of type ${this.name}`);var u=l.$$.ptrType.registeredClass,p=va(l.$$.ptr,u,this.registeredClass);return p}function M0(a,l){var u;if(l===null)return this.isReference&&ct(`null is not a valid ${this.name}`),this.isSmartPointer?(u=this.rawConstructor(),a!==null&&a.push(this.rawDestructor,u),u):0;(!l||!l.$$)&&ct(`Cannot pass "${vr(l)}" as a ${this.name}`),l.$$.ptr||ct(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&l.$$.ptrType.isConst&&ct(`Cannot convert argument of type ${l.$$.smartPtrType?l.$$.smartPtrType.name:l.$$.ptrType.name} to parameter type ${this.name}`);var p=l.$$.ptrType.registeredClass;if(u=va(l.$$.ptr,p,this.registeredClass),this.isSmartPointer)switch(l.$$.smartPtr===void 0&&ct("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:l.$$.smartPtrType===this?u=l.$$.smartPtr:ct(`Cannot convert argument of type ${l.$$.smartPtrType?l.$$.smartPtrType.name:l.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:u=l.$$.smartPtr;break;case 2:if(l.$$.smartPtrType===this)u=l.$$.smartPtr;else{var v=l.clone();u=this.rawShare(u,an.toHandle(()=>v.delete())),a!==null&&a.push(this.rawDestructor,u)}break;default:ct("Unsupporting sharing policy")}return u}function E0(a,l){if(l===null)return this.isReference&&ct(`null is not a valid ${this.name}`),0;l.$$||ct(`Cannot pass "${vr(l)}" as a ${this.name}`),l.$$.ptr||ct(`Cannot pass deleted object as a pointer of type ${this.name}`),l.$$.ptrType.isConst&&ct(`Cannot convert argument of type ${l.$$.ptrType.name} to parameter type ${this.name}`);var u=l.$$.ptrType.registeredClass,p=va(l.$$.ptr,u,this.registeredClass);return p}function ya(a){return this.fromWireType(Pe[a>>2])}var w0=()=>{Object.assign(ba.prototype,{getPointee(a){return this.rawGetPointee&&(a=this.rawGetPointee(a)),a},destructor(a){this.rawDestructor?.(a)},argPackAdvance:mi,readValueFromPointer:ya,fromWireType:Mu})};function ba(a,l,u,p,v,M,A,P,k,$,ae){this.name=a,this.registeredClass=l,this.isReference=u,this.isConst=p,this.isSmartPointer=v,this.pointeeType=M,this.sharingPolicy=A,this.rawGetPointee=P,this.rawConstructor=k,this.rawShare=$,this.rawDestructor=ae,!v&&l.baseClass===void 0?p?(this.toWireType=S0,this.destructorFunction=null):(this.toWireType=E0,this.destructorFunction=null):this.toWireType=M0}var Eu=(a,l,u)=>{t.hasOwnProperty(a)||pa("Replacing nonexistent public symbol"),t[a].overloadTable!==void 0&&u!==void 0?t[a].overloadTable[u]=l:(t[a]=l,t[a].argCount=u)},wu=[],xa,Ce=a=>{var l=wu[a];return l||(wu[a]=l=xa.get(a)),R(xa.get(a)==l,"JavaScript-side Wasm function table mirror is out of date!"),l},_i=(a,l,u=!1)=>{R(!u,"Async bindings are only supported with JSPI."),a=qt(a);function p(){var M=Ce(l);return M}var v=p();return typeof v!="function"&&ct(`unknown function pointer with signature ${a}: ${l}`),v};class T0 extends Error{}var Tu=a=>{var l=Xu(a),u=qt(l);return vi(l),u},yr=(a,l)=>{var u=[],p={};function v(M){if(!p[M]&&!Tt[M]){if(tn[M]){tn[M].forEach(v);return}u.push(M),p[M]=!0}}throw l.forEach(v),new T0(`${a}: `+u.map(Tu).join([", "]))},ri=(a,l,u)=>{a.forEach(P=>tn[P]=l);function p(P){var k=u(P);k.length!==a.length&&pa("Mismatched type converter count");for(var $=0;$<a.length;++$)nn(a[$],k[$])}var v=new Array(l.length),M=[],A=0;l.forEach((P,k)=>{Tt.hasOwnProperty(P)?v[k]=Tt[P]:(M.push(P),zn.hasOwnProperty(P)||(zn[P]=[]),zn[P].push(()=>{v[k]=Tt[P],++A,A===M.length&&p(v)}))}),M.length===0&&p(v)},A0=(a,l,u,p,v,M,A,P,k,$,ae,fe,xe)=>{ae=qt(ae),M=_i(v,M),P&&=_i(A,P),$&&=_i(k,$),xe=_i(fe,xe);var ve=b0(ae);Oo(ve,function(){yr(`Cannot construct ${ae} due to unbound types`,[p])}),ri([a,l,u],p?[p]:[],we=>{we=we[0];var dt,Ct;p?(dt=we.registeredClass,Ct=dt.instancePrototype):Ct=_a.prototype;var At=ga(ae,function(...Yt){if(Object.getPrototypeOf(this)!==$t)throw new xn(`Use 'new' to construct ${ae}`);if(Bt.constructor_body===void 0)throw new xn(`${ae} has no accessible constructor`);var Sr=Bt.constructor_body[Yt.length];if(Sr===void 0)throw new xn(`Tried to invoke ctor of ${ae} with invalid number of parameters (${Yt.length}) - expected (${Object.keys(Bt.constructor_body).toString()}) parameters instead!`);return Sr.apply(this,Yt)}),$t=Object.create(Ct,{constructor:{value:At}});At.prototype=$t;var Bt=new x0(ae,At,$t,xe,dt,M,P,$);Bt.baseClass&&(Bt.baseClass.__derivedClasses??=[],Bt.baseClass.__derivedClasses.push(Bt));var wn=new ba(ae,Bt,!0,!1,!1),cn=new ba(ae+"*",Bt,!1,!1,!1),Pn=new ba(ae+" const*",Bt,!1,!0,!1);return Su[a]={pointerType:cn,constPointerType:Pn},Eu(ve,At),[wn,cn,Pn]})},ko=a=>{for(;a.length;){var l=a.pop(),u=a.pop();u(l)}};function Au(a){for(var l=1;l<a.length;++l)if(a[l]!==null&&a[l].destructorFunction===void 0)return!0;return!1}function R0(a,l,u,p,v){if(a<l||a>u){var M=l==u?l:`${l} to ${u}`;v(`function ${p} called with ${a} arguments, expected ${M}`)}}function C0(a,l,u,p){var v=Au(a),M=a.length-2,A=[],P=["fn"];l&&P.push("thisWired");for(var k=0;k<M;++k)A.push(`arg${k}`),P.push(`arg${k}Wired`);A=A.join(","),P=P.join(",");var $=`return function (${A}) {
`;$+=`checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`,v&&($+=`var destructors = [];
`);var ae=v?"destructors":"null",fe=["humanName","throwBindingError","invoker","fn","runDestructors","retType","classParam"];l&&($+=`var thisWired = classParam['toWireType'](${ae}, this);
`);for(var k=0;k<M;++k)$+=`var arg${k}Wired = argType${k}['toWireType'](${ae}, arg${k});
`,fe.push(`argType${k}`);if($+=(u||p?"var rv = ":"")+`invoker(${P});
`,v)$+=`runDestructors(destructors);
`;else for(var k=l?1:2;k<a.length;++k){var xe=k===1?"thisWired":"arg"+(k-2)+"Wired";a[k].destructorFunction!==null&&($+=`${xe}_dtor(${xe});
`,fe.push(`${xe}_dtor`))}return u&&($+=`var ret = retType['fromWireType'](rv);
return ret;
`),$+=`}
`,fe.push("checkArgCount","minArgs","maxArgs"),$=`if (arguments.length !== ${fe.length}){ throw new Error(humanName + "Expected ${fe.length} closure arguments " + arguments.length + " given."); }
${$}`,[fe,$]}function P0(a){for(var l=a.length-2,u=a.length-1;u>=2&&a[u].optional;--u)l--;return l}function Sa(a,l,u,p,v,M){var A=l.length;A<2&&ct("argTypes array size mismatch! Must at least get return value and 'this' types!"),R(!M,"Async bindings are only supported with JSPI.");for(var P=l[1]!==null&&u!==null,k=Au(l),$=l[0].name!=="void",ae=A-2,fe=P0(l),xe=[a,ct,p,v,ko,l[0],l[1]],ve=0;ve<A-2;++ve)xe.push(l[ve+2]);if(!k)for(var ve=P?1:2;ve<l.length;++ve)l[ve].destructorFunction!==null&&xe.push(l[ve].destructorFunction);xe.push(R0,fe,ae);let[we,dt]=C0(l,P,$,M);var Ct=new Function(...we,dt)(...xe);return ga(a,Ct)}var Ma=(a,l)=>{for(var u=[],p=0;p<a;p++)u.push(Pe[l+p*4>>2]);return u},Bo=a=>{a=a.trim();const l=a.indexOf("(");return l===-1?a:(R(a.endsWith(")"),"Parentheses for argument names should match."),a.slice(0,l))},L0=(a,l,u,p,v,M,A,P,k)=>{var $=Ma(u,p);l=qt(l),l=Bo(l),M=_i(v,M,P),ri([],[a],ae=>{ae=ae[0];var fe=`${ae.name}.${l}`;function xe(){yr(`Cannot call ${fe} due to unbound types`,$)}l.startsWith("@@")&&(l=Symbol[l.substring(2)]);var ve=ae.registeredClass.constructor;return ve[l]===void 0?(xe.argCount=u-1,ve[l]=xe):(Uo(ve,l,fe),ve[l].overloadTable[u-1]=xe),ri([],$,we=>{var dt=[we[0],null].concat(we.slice(1)),Ct=Sa(fe,dt,null,M,A,P);if(ve[l].overloadTable===void 0?(Ct.argCount=u-1,ve[l]=Ct):ve[l].overloadTable[u-1]=Ct,ae.registeredClass.__derivedClasses)for(const At of ae.registeredClass.__derivedClasses)At.constructor.hasOwnProperty(l)||(At.constructor[l]=Ct);return[]}),[]})},I0=(a,l,u,p,v,M)=>{R(l>0);var A=Ma(l,u);v=_i(p,v),ri([],[a],P=>{P=P[0];var k=`constructor ${P.name}`;if(P.registeredClass.constructor_body===void 0&&(P.registeredClass.constructor_body=[]),P.registeredClass.constructor_body[l-1]!==void 0)throw new xn(`Cannot register multiple constructors with identical number of parameters (${l-1}) for class '${P.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return P.registeredClass.constructor_body[l-1]=()=>{yr(`Cannot construct ${P.name} due to unbound types`,A)},ri([],A,$=>($.splice(1,0,null),P.registeredClass.constructor_body[l-1]=Sa(k,$,null,v,M),[])),[]})},D0=(a,l,u,p,v,M,A,P,k,$)=>{var ae=Ma(u,p);l=qt(l),l=Bo(l),M=_i(v,M,k),ri([],[a],fe=>{fe=fe[0];var xe=`${fe.name}.${l}`;l.startsWith("@@")&&(l=Symbol[l.substring(2)]),P&&fe.registeredClass.pureVirtualFunctions.push(l);function ve(){yr(`Cannot call ${xe} due to unbound types`,ae)}var we=fe.registeredClass.instancePrototype,dt=we[l];return dt===void 0||dt.overloadTable===void 0&&dt.className!==fe.name&&dt.argCount===u-2?(ve.argCount=u-2,ve.className=fe.name,we[l]=ve):(Uo(we,l,xe),we[l].overloadTable[u-2]=ve),ri([],ae,Ct=>{var At=Sa(xe,Ct,fe,M,A,k);return we[l].overloadTable===void 0?(At.argCount=u-2,we[l]=At):we[l].overloadTable[u-2]=At,[]}),[]})},Ru=(a,l,u)=>(a instanceof Object||ct(`${u} with invalid "this": ${a}`),a instanceof l.registeredClass.constructor||ct(`${u} incompatible with "this" of type ${a.constructor.name}`),a.$$.ptr||ct(`cannot call emscripten binding method ${u} on deleted object`),va(a.$$.ptr,a.$$.ptrType.registeredClass,l.registeredClass)),N0=(a,l,u,p,v,M,A,P,k,$)=>{l=qt(l),v=_i(p,v),ri([],[a],ae=>{ae=ae[0];var fe=`${ae.name}.${l}`,xe={get(){yr(`Cannot access ${fe} due to unbound types`,[u,A])},enumerable:!0,configurable:!0};return k?xe.set=()=>yr(`Cannot access ${fe} due to unbound types`,[u,A]):xe.set=ve=>ct(fe+" is a read-only property"),Object.defineProperty(ae.registeredClass.instancePrototype,l,xe),ri([],k?[u,A]:[u],ve=>{var we=ve[0],dt={get(){var At=Ru(this,ae,fe+" getter");return we.fromWireType(v(M,At))},enumerable:!0};if(k){k=_i(P,k);var Ct=ve[1];dt.set=function(At){var $t=Ru(this,ae,fe+" setter"),Bt=[];k($,$t,Ct.toWireType(Bt,At)),ko(Bt)}}return Object.defineProperty(ae.registeredClass.instancePrototype,l,dt),[]}),[]})},F0=(a,l,u)=>{a=qt(a),ri([],[l],p=>(p=p[0],t[a]=p.fromWireType(u),[]))},Cu=[],gi=[0,1,,1,null,1,!0,1,!1,1],zo=a=>{a>9&&--gi[a+1]===0&&(R(gi[a]!==void 0,"Decref for unallocated handle."),gi[a]=void 0,Cu.push(a))},an={toValue:a=>(a||ct(`Cannot use deleted val. handle = ${a}`),R(a===2||gi[a]!==void 0&&a%2===0,`invalid handle: ${a}`),gi[a]),toHandle:a=>{switch(a){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{const l=Cu.pop()||gi.length;return gi[l]=a,gi[l+1]=1,l}}}},Pu={name:"emscripten::val",fromWireType:a=>{var l=an.toValue(a);return zo(a),l},toWireType:(a,l)=>an.toHandle(l),argPackAdvance:mi,readValueFromPointer:ya,destructorFunction:null},Lu=a=>nn(a,Pu),U0=(a,l,u)=>{switch(l){case 1:return u?function(p){return this.fromWireType(ee[p])}:function(p){return this.fromWireType(Se[p])};case 2:return u?function(p){return this.fromWireType(Be[p>>1])}:function(p){return this.fromWireType(Je[p>>1])};case 4:return u?function(p){return this.fromWireType(oe[p>>2])}:function(p){return this.fromWireType(Pe[p>>2])};default:throw new TypeError(`invalid integer width (${l}): ${a}`)}},O0=(a,l,u,p)=>{l=qt(l);function v(){}v.values={},nn(a,{name:l,constructor:v,fromWireType:function(M){return this.constructor.values[M]},toWireType:(M,A)=>A.value,argPackAdvance:mi,readValueFromPointer:U0(l,u,p),destructorFunction:null}),Oo(l,v)},Ts=(a,l)=>{var u=Tt[a];return u===void 0&&ct(`${l} has unknown type ${Tu(a)}`),u},k0=(a,l,u)=>{var p=Ts(a,"enum");l=qt(l);var v=p.constructor,M=Object.create(p.constructor.prototype,{value:{value:u},constructor:{value:ga(`${p.name}_${l}`,function(){})}});v.values[u]=M,v[l]=M},B0=(a,l)=>{switch(l){case 4:return function(u){return this.fromWireType(Ft[u>>2])};case 8:return function(u){return this.fromWireType(lt[u>>3])};default:throw new TypeError(`invalid float width (${l}): ${a}`)}},z0=(a,l,u)=>{l=qt(l),nn(a,{name:l,fromWireType:p=>p,toWireType:(p,v)=>{if(typeof v!="number"&&typeof v!="boolean")throw new TypeError(`Cannot convert ${vr(v)} to ${this.name}`);return v},argPackAdvance:mi,readValueFromPointer:B0(l,u),destructorFunction:null})},H0=(a,l,u,p,v,M,A,P)=>{var k=Ma(l,u);a=qt(a),a=Bo(a),v=_i(p,v,A),Oo(a,function(){yr(`Cannot call ${a} due to unbound types`,k)},l-1),ri([],k,$=>{var ae=[$[0],null].concat($.slice(1));return Eu(a,Sa(a,ae,null,v,M,A),l-1),[]})},G0=(a,l,u,p,v)=>{l=qt(l);const M=p===0;let A=k=>k;if(M){var P=32-8*u;A=k=>k<<P>>>P,v=A(v)}nn(a,{name:l,fromWireType:A,toWireType:(k,$)=>{if(typeof $!="number"&&typeof $!="boolean")throw new TypeError(`Cannot convert "${vr($)}" to ${l}`);return vu(l,$,p,v),$},argPackAdvance:mi,readValueFromPointer:Es(l,u,p!==0),destructorFunction:null})},V0=(a,l,u)=>{var p=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],v=p[l];function M(A){var P=Pe[A>>2],k=Pe[A+4>>2];return new v(ee.buffer,k,P)}u=qt(u),nn(a,{name:u,fromWireType:M,argPackAdvance:mi,readValueFromPointer:M},{ignoreDuplicateRegistrations:!0})},W0=Object.assign({optional:!0},Pu),X0=(a,l)=>{nn(a,W0)},br=(a,l,u)=>(R(typeof u=="number","stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),gr(a,Se,l,u)),j0=(a,l)=>{l=qt(l),nn(a,{name:l,fromWireType(u){for(var p=Pe[u>>2],v=u+4,M,A,P=v,A=0;A<=p;++A){var k=v+A;if(A==p||Se[k]==0){var $=k-P,ae=tt(P,$);M===void 0?M=ae:(M+="\0",M+=ae),P=k+1}}return vi(u),M},toWireType(u,p){p instanceof ArrayBuffer&&(p=new Uint8Array(p));var v,M=typeof p=="string";M||ArrayBuffer.isView(p)&&p.BYTES_PER_ELEMENT==1||ct("Cannot pass non-string to std::string"),M?v=ii(p):v=p.length;var A=Vo(4+v+1),P=A+4;return Pe[A>>2]=v,M?br(p,P,v+1):Se.set(p,P),u!==null&&u.push(vi,A),A},argPackAdvance:mi,readValueFromPointer:ya,destructorFunction(u){vi(u)}})},Iu=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,q0=(a,l)=>{R(a%2==0,"Pointer passed to UTF16ToString must be aligned to two bytes!");for(var u=a>>1,p=u+l/2,v=u;!(v>=p)&&Je[v];)++v;if(v-u>16&&Iu)return Iu.decode(Je.subarray(u,v));for(var M="",A=u;!(A>=p);++A){var P=Je[A];if(P==0)break;M+=String.fromCharCode(P)}return M},Y0=(a,l,u)=>{if(R(l%2==0,"Pointer passed to stringToUTF16 must be aligned to two bytes!"),R(typeof u=="number","stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),u??=2147483647,u<2)return 0;u-=2;for(var p=l,v=u<a.length*2?u/2:a.length,M=0;M<v;++M){var A=a.charCodeAt(M);Be[l>>1]=A,l+=2}return Be[l>>1]=0,l-p},K0=a=>a.length*2,$0=(a,l)=>{R(a%4==0,"Pointer passed to UTF32ToString must be aligned to four bytes!");for(var u="",p=0;!(p>=l/4);p++){var v=oe[a+p*4>>2];if(!v)break;u+=String.fromCodePoint(v)}return u},Z0=(a,l,u)=>{if(R(l%4==0,"Pointer passed to stringToUTF32 must be aligned to four bytes!"),R(typeof u=="number","stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),u??=2147483647,u<4)return 0;for(var p=l,v=p+u-4,M=0;M<a.length;++M){var A=a.codePointAt(M);if(A>65535&&M++,oe[l>>2]=A,l+=4,l+4>v)break}return oe[l>>2]=0,l-p},J0=a=>{for(var l=0,u=0;u<a.length;++u){var p=a.codePointAt(u);p>65535&&u++,l+=4}return l},Q0=(a,l,u)=>{u=qt(u);var p,v,M,A;l===2?(p=q0,v=Y0,A=K0,M=P=>Je[P>>1]):l===4&&(p=$0,v=Z0,A=J0,M=P=>Pe[P>>2]),nn(a,{name:u,fromWireType:P=>{for(var k=Pe[P>>2],$,ae=P+4,fe=0;fe<=k;++fe){var xe=P+4+fe*l;if(fe==k||M(xe)==0){var ve=xe-ae,we=p(ae,ve);$===void 0?$=we:($+="\0",$+=we),ae=xe+l}}return vi(P),$},toWireType:(P,k)=>{typeof k!="string"&&ct(`Cannot pass non-string to C++ string type ${u}`);var $=A(k),ae=Vo(4+$+l);return Pe[ae>>2]=$/l,v(k,ae+4,$+l),P!==null&&P.push(vi,ae),ae},argPackAdvance:mi,readValueFromPointer:ya,destructorFunction(P){vi(P)}})},ep=(a,l)=>{Lu(a)},tp=(a,l)=>{l=qt(l),nn(a,{isVoid:!0,name:l,argPackAdvance:0,fromWireType:()=>{},toWireType:(u,p)=>{}})},np=()=>{throw new q},Du=(a,l,u)=>{var p=[],v=a.toWireType(p,u);return p.length&&(Pe[l>>2]=an.toHandle(p)),v},ip=(a,l,u)=>(a=an.toValue(a),l=Ts(l,"emval::as"),Du(l,u,a)),rp=(a,l)=>(a=an.toValue(a),l=Ts(l,"emval::as"),l.toWireType(null,a)),Ea=[],sp=(a,l,u,p)=>(a=Ea[a],l=an.toValue(l),a(null,l,u,p)),ap={},Ho=a=>{var l=ap[a];return l===void 0?qt(a):l},op=(a,l,u,p,v)=>(a=Ea[a],l=an.toValue(l),u=Ho(u),a(l,l[u],p,v)),Nu=()=>globalThis,lp=a=>a===0?an.toHandle(Nu()):(a=Ho(a),an.toHandle(Nu()[a])),cp=a=>{var l=Ea.length;return Ea.push(a),l},up=(a,l)=>{for(var u=new Array(a),p=0;p<a;++p)u[p]=Ts(Pe[l+p*4>>2],`parameter ${p}`);return u},hp=(a,l,u)=>{var p=up(a,l),v=p.shift();a--;var M=`return function (obj, func, destructorsRef, args) {
`,A=0,P=[];u===0&&P.push("obj");for(var k=["retType"],$=[v],ae=0;ae<a;++ae)P.push(`arg${ae}`),k.push(`argType${ae}`),$.push(p[ae]),M+=`  var arg${ae} = argType${ae}.readValueFromPointer(args${A?"+"+A:""});
`,A+=p[ae].argPackAdvance;var fe=u===1?"new func":"func.call";M+=`  var rv = ${fe}(${P.join(", ")});
`,v.isVoid||(k.push("emval_returnValue"),$.push(Du),M+=`  return emval_returnValue(retType, destructorsRef, rv);
`),M+=`};
`;var xe=new Function(...k,M)(...$),ve=`methodCaller<(${p.map(we=>we.name).join(", ")}) => ${v.name}>`;return cp(ga(ve,xe))},dp=(a,l)=>(a=an.toValue(a),l=an.toValue(l),an.toHandle(a[l])),fp=a=>{a>9&&(gi[a+1]+=1)},pp=a=>(a=an.toValue(a),typeof a=="number"),mp=a=>(a=an.toValue(a),typeof a=="string"),_p=()=>an.toHandle([]),gp=a=>an.toHandle(Ho(a)),vp=a=>{var l=an.toValue(a);ko(l),zo(a)},yp=(a,l)=>{a=Ts(a,"_emval_take_value");var u=a.readValueFromPointer(l);return an.toHandle(u)},bp=a=>{throw a=an.toValue(a),a},xp=a=>a%4===0&&(a%100!==0||a%400===0),Sp=[0,31,60,91,121,152,182,213,244,274,305,335],Mp=[0,31,59,90,120,151,181,212,243,273,304,334],Fu=a=>{var l=xp(a.getFullYear()),u=l?Sp:Mp,p=u[a.getMonth()]+a.getDate()-1;return p},Ep=9007199254740992,wp=-9007199254740992,Uu=a=>a<wp||a>Ep?NaN:Number(a);function Tp(a,l){a=Uu(a);var u=new Date(a*1e3);oe[l>>2]=u.getSeconds(),oe[l+4>>2]=u.getMinutes(),oe[l+8>>2]=u.getHours(),oe[l+12>>2]=u.getDate(),oe[l+16>>2]=u.getMonth(),oe[l+20>>2]=u.getFullYear()-1900,oe[l+24>>2]=u.getDay();var p=Fu(u)|0;oe[l+28>>2]=p,oe[l+36>>2]=-(u.getTimezoneOffset()*60);var v=new Date(u.getFullYear(),0,1),M=new Date(u.getFullYear(),6,1).getTimezoneOffset(),A=v.getTimezoneOffset(),P=(M!=A&&u.getTimezoneOffset()==Math.min(A,M))|0;oe[l+32>>2]=P}var Ap=function(a){var l=(()=>{var u=new Date(oe[a+20>>2]+1900,oe[a+16>>2],oe[a+12>>2],oe[a+8>>2],oe[a+4>>2],oe[a>>2],0),p=oe[a+32>>2],v=u.getTimezoneOffset(),M=new Date(u.getFullYear(),0,1),A=new Date(u.getFullYear(),6,1).getTimezoneOffset(),P=M.getTimezoneOffset(),k=Math.min(P,A);if(p<0)oe[a+32>>2]=+(A!=P&&k==v);else if(p>0!=(k==v)){var $=Math.max(P,A),ae=p>0?k:$;u.setTime(u.getTime()+(ae-v)*6e4)}oe[a+24>>2]=u.getDay();var fe=Fu(u)|0;oe[a+28>>2]=fe,oe[a>>2]=u.getSeconds(),oe[a+4>>2]=u.getMinutes(),oe[a+8>>2]=u.getHours(),oe[a+12>>2]=u.getDate(),oe[a+16>>2]=u.getMonth(),oe[a+20>>2]=u.getYear();var xe=u.getTime();return isNaN(xe)?-1:xe/1e3})();return BigInt(l)},Rp=(a,l,u,p)=>{var v=new Date().getFullYear(),M=new Date(v,0,1),A=new Date(v,6,1),P=M.getTimezoneOffset(),k=A.getTimezoneOffset(),$=Math.max(P,k);Pe[a>>2]=$*60,oe[l>>2]=+(P!=k);var ae=ve=>{var we=ve>=0?"-":"+",dt=Math.abs(ve),Ct=String(Math.floor(dt/60)).padStart(2,"0"),At=String(dt%60).padStart(2,"0");return`UTC${we}${Ct}${At}`},fe=ae(P),xe=ae(k);R(fe),R(xe),R(ii(fe)<=16,`timezone name truncated to fit in TZNAME_MAX (${fe})`),R(ii(xe)<=16,`timezone name truncated to fit in TZNAME_MAX (${xe})`),k<P?(br(fe,u,17),br(xe,p,17)):(br(fe,p,17),br(xe,u,17))},Ou=()=>performance.now(),ku=()=>Date.now(),Cp=a=>a>=0&&a<=3;function Pp(a,l,u){if(!Cp(a))return 28;var p;a===0?p=ku():p=Ou();var v=Math.round(p*1e3*1e3);return ce[u>>3]=BigInt(v),0}var wa=[],Lp=(a,l)=>{R(Array.isArray(wa)),R(l%16==0),wa.length=0;for(var u;u=Se[a++];){var p=String.fromCharCode(u),v=["d","f","i","p"];v.push("j"),R(v.includes(p),`Invalid character ${u}("${p}") in readEmAsmArgs! Use only [${v}], and do not specify "v" for void return argument.`);var M=u!=105;M&=u!=112,l+=M&&l%8?4:0,wa.push(u==112?Pe[l>>2]:u==106?ce[l>>3]:u==105?oe[l>>2]:lt[l>>3]),l+=M?8:4}return wa},Ip=(a,l,u)=>{var p=Lp(l,u);return R(Wu.hasOwnProperty(a),`No EM_ASM constant found at address ${a}.  The loaded WebAssembly file is likely out of sync with the generated JavaScript.`),Wu[a](...p)},Dp=(a,l,u)=>Ip(a,l,u),Bu=()=>2147483648,Np=()=>Bu(),Fp=(a,l)=>(R(l,"alignment argument is required"),Math.ceil(a/l)*l),Up=a=>{var l=it.buffer,u=(a-l.byteLength+65535)/65536|0;try{return it.grow(u),Qe(),1}catch(p){U(`growMemory: Attempted to grow heap from ${l.byteLength} bytes to ${a} bytes, but got error: ${p}`)}},Op=a=>{var l=Se.length;a>>>=0,R(a>l);var u=Bu();if(a>u)return U(`Cannot enlarge memory, requested ${a} bytes, but the limit is ${u} bytes!`),!1;for(var p=1;p<=4;p*=2){var v=l*(1+.2/p);v=Math.min(v,a+100663296);var M=Math.min(u,Fp(Math.max(a,v),65536)),A=Up(M);if(A)return!0}return U(`Failed to grow the heap from ${l} bytes to ${M} bytes, not enough memory!`),!1},Go={},kp=()=>h||"./this.program",As=()=>{if(!As.strings){var a=(typeof navigator=="object"&&navigator.language||"C").replace("-","_")+".UTF-8",l={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:a,_:kp()};for(var u in Go)Go[u]===void 0?delete l[u]:l[u]=Go[u];var p=[];for(var u in l)p.push(`${u}=${l[u]}`);As.strings=p}return As.strings},Bp=(a,l)=>{var u=0,p=0;for(var v of As()){var M=l+u;Pe[a+p>>2]=M,u+=br(v,M,1/0)+1,p+=4}return 0},zp=(a,l)=>{var u=As();Pe[a>>2]=u.length;var p=0;for(var v of u)p+=ii(v)+1;return Pe[l>>2]=p,0},zu=0,Hu=()=>Ue||zu>0,Hp=a=>{Hu()||(t.onExit?.(a),F=!0),d(a,new Re(a))},Gp=(a,l)=>{if(ig(),Hu()&&!l){var u=`program exited (with status: ${a}), but keepRuntimeAlive() is set (counter=${zu}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;Ye?.(u),U(u)}Hp(a)},Vp=Gp;function Wp(a){try{var l=He.getStreamFromFD(a);return w.close(l),0}catch(u){if(typeof w>"u"||u.name!=="ErrnoError")throw u;return u.errno}}var Xp=(a,l,u,p)=>{for(var v=0,M=0;M<u;M++){var A=Pe[l>>2],P=Pe[l+4>>2];l+=8;var k=w.read(a,ee,A,P,p);if(k<0)return-1;if(v+=k,k<P)break}return v};function jp(a,l,u,p){try{var v=He.getStreamFromFD(a),M=Xp(v,l,u);return Pe[p>>2]=M,0}catch(A){if(typeof w>"u"||A.name!=="ErrnoError")throw A;return A.errno}}function qp(a,l,u,p){l=Uu(l);try{if(isNaN(l))return 61;var v=He.getStreamFromFD(a);return w.llseek(v,l,u),ce[p>>3]=BigInt(v.position),v.getdents&&l===0&&u===0&&(v.getdents=null),0}catch(M){if(typeof w>"u"||M.name!=="ErrnoError")throw M;return M.errno}}var Yp=(a,l,u,p)=>{for(var v=0,M=0;M<u;M++){var A=Pe[l>>2],P=Pe[l+4>>2];l+=8;var k=w.write(a,ee,A,P,p);if(k<0)return-1;if(v+=k,k<P)break}return v};function Kp(a,l,u,p){try{var v=He.getStreamFromFD(a),M=Yp(v,l,u);return Pe[p>>2]=M,0}catch(A){if(typeof w>"u"||A.name!=="ErrnoError")throw A;return A.errno}}var $p=a=>a,Zp=a=>{var l=t["_"+a];return R(l,"Cannot call unknown function "+a+", make sure it is exported"),l},Jp=(a,l)=>{R(a.length>=0,"writeArrayToMemory array must have a length (should be an array or typed array)"),ee.set(a,l)},Ta=a=>$u(a),Qp=a=>{var l=ii(a)+1,u=Ta(l);return br(a,u,l),u},Gu=(a,l,u,p,v)=>{var M={string:we=>{var dt=0;return we!=null&&we!==0&&(dt=Qp(we)),dt},array:we=>{var dt=Ta(we.length);return Jp(we,dt),dt}};function A(we){return l==="string"?tt(we):l==="boolean"?!!we:we}var P=Zp(a),k=[],$=0;if(R(l!=="array",'Return type should not be "array".'),p)for(var ae=0;ae<p.length;ae++){var fe=M[u[ae]];fe?($===0&&($=H()),k[ae]=fe(p[ae])):k[ae]=p[ae]}var xe=P(...k);function ve(we){return $!==0&&W($),A(we)}return xe=ve(xe),xe},em=(a,l,u,p)=>(...v)=>Gu(a,l,u,v),tm=(...a)=>w.createPath(...a),nm=(...a)=>w.unlink(...a),im=(...a)=>w.createLazyFile(...a),rm=(...a)=>w.createDevice(...a),sm=a=>Aa(a),am=a=>jo(a),om=a=>{var l=H(),u=Ta(4),p=Ta(4);Ju(a,u,p);var v=Pe[u>>2],M=Pe[p>>2],A=tt(v);vi(v);var P;return M&&(P=tt(M),vi(M)),W(l),[A,P]},Vu=a=>om(a);w.createPreloadedFile=Ze,w.staticInit(),g0(),w0(),R(gi.length===10),t.noExitRuntime&&(Ue=t.noExitRuntime),t.preloadPlugins&&(ne=t.preloadPlugins),t.print&&(L=t.print),t.printErr&&(U=t.printErr),t.wasmBinary&&(I=t.wasmBinary),um(),t.arguments&&t.arguments,t.thisProgram&&(h=t.thisProgram),R(typeof t.memoryInitializerPrefixURL>"u","Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"),R(typeof t.pthreadMainPrefixURL>"u","Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"),R(typeof t.cdInitializerPrefixURL>"u","Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"),R(typeof t.filePackagePrefixURL>"u","Module.filePackagePrefixURL option was removed, use Module.locateFile instead"),R(typeof t.read>"u","Module.read option was removed"),R(typeof t.readAsync>"u","Module.readAsync option was removed (modify readAsync in JS)"),R(typeof t.readBinary>"u","Module.readBinary option was removed (modify readBinary in JS)"),R(typeof t.setWindowTitle>"u","Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"),R(typeof t.TOTAL_MEMORY>"u","Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"),R(typeof t.ENVIRONMENT>"u","Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"),R(typeof t.STACK_SIZE>"u","STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"),R(typeof t.wasmMemory>"u","Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"),R(typeof t.INITIAL_MEMORY>"u","Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"),t.addRunDependency=at,t.removeRunDependency=X,t.ccall=Gu,t.cwrap=em,t.FS_createPreloadedFile=Ze,t.FS_unlink=nm,t.FS_createPath=tm,t.FS_createDevice=rm,t.FS=w,t.FS_createDataFile=J,t.FS_createLazyFile=im,t.MEMFS=x;var lm=["writeI53ToI64","writeI53ToI64Clamped","writeI53ToI64Signaling","writeI53ToU64Clamped","writeI53ToU64Signaling","readI53FromI64","readI53FromU64","convertI32PairToI53","convertI32PairToI53Checked","convertU32PairToI53","getTempRet0","zeroMemory","withStackSave","inetPton4","inetNtop4","inetPton6","inetNtop6","readSockaddr","writeSockaddr","emscriptenLog","runMainThreadEmAsm","jstoi_q","autoResumeAudioContext","getDynCaller","dynCall","handleException","runtimeKeepalivePush","runtimeKeepalivePop","callUserCallback","maybeExit","asmjsMangle","HandleAllocator","getNativeTypeSize","addOnInit","addOnPostCtor","addOnPreMain","addOnExit","STACK_SIZE","STACK_ALIGN","POINTER_SIZE","ASSERTIONS","uleb128Encode","sigToWasmTypes","generateFuncType","convertJsFunctionToWasm","getEmptyTableSlot","updateTableMap","getFunctionAddress","addFunction","removeFunction","reallyNegative","unSign","strLen","reSign","formatString","intArrayToString","stringToAscii","stringToNewUTF8","registerKeyEventCallback","maybeCStringToJsString","findEventTarget","getBoundingClientRect","fillMouseEventData","registerMouseEventCallback","registerWheelEventCallback","registerUiEventCallback","registerFocusEventCallback","fillDeviceOrientationEventData","registerDeviceOrientationEventCallback","fillDeviceMotionEventData","registerDeviceMotionEventCallback","screenOrientation","fillOrientationChangeEventData","registerOrientationChangeEventCallback","fillFullscreenChangeEventData","registerFullscreenChangeEventCallback","JSEvents_requestFullscreen","JSEvents_resizeCanvasForFullscreen","registerRestoreOldStyle","hideEverythingExceptGivenElement","restoreHiddenElements","setLetterbox","softFullscreenResizeWebGLRenderTarget","doRequestFullscreen","fillPointerlockChangeEventData","registerPointerlockChangeEventCallback","registerPointerlockErrorEventCallback","requestPointerLock","fillVisibilityChangeEventData","registerVisibilityChangeEventCallback","registerTouchEventCallback","fillGamepadEventData","registerGamepadEventCallback","registerBeforeUnloadEventCallback","fillBatteryEventData","battery","registerBatteryEventCallback","setCanvasElementSize","getCanvasElementSize","jsStackTrace","getCallstack","convertPCtoSourceLocation","wasiRightsToMuslOFlags","wasiOFlagsToMuslOFlags","safeSetTimeout","setImmediateWrapped","safeRequestAnimationFrame","clearImmediateWrapped","registerPostMainLoop","registerPreMainLoop","getPromise","makePromise","idsToPromises","makePromiseCallback","Browser_asyncPrepareDataCounter","arraySum","addDays","getSocketFromFD","getSocketAddress","FS_mkdirTree","_setNetworkCallback","heapObjectForWebGLType","toTypedArrayIndex","webgl_enable_ANGLE_instanced_arrays","webgl_enable_OES_vertex_array_object","webgl_enable_WEBGL_draw_buffers","webgl_enable_WEBGL_multi_draw","webgl_enable_EXT_polygon_offset_clamp","webgl_enable_EXT_clip_control","webgl_enable_WEBGL_polygon_mode","emscriptenWebGLGet","computeUnpackAlignedImageSize","colorChannelsInGlTextureFormat","emscriptenWebGLGetTexPixelData","emscriptenWebGLGetUniform","webglGetUniformLocation","webglPrepareUniformLocationsBeforeFirstUse","webglGetLeftBracePos","emscriptenWebGLGetVertexAttrib","__glGetActiveAttribOrUniform","writeGLArray","registerWebGlEventCallback","runAndAbortIfError","ALLOC_NORMAL","ALLOC_STACK","allocate","writeStringToMemory","writeAsciiToMemory","demangle","stackTrace","getFunctionArgsName","createJsInvokerSignature","PureVirtualError","registerInheritedInstance","unregisterInheritedInstance","getInheritedInstanceCount","getLiveInheritedInstances","setDelayFunction","count_emval_handles"];lm.forEach(ue);var cm=["run","out","err","callMain","abort","wasmMemory","wasmExports","HEAPF32","HEAPF64","HEAP8","HEAPU8","HEAP16","HEAPU16","HEAP32","HEAPU32","HEAP64","HEAPU64","writeStackCookie","checkStackCookie","INT53_MAX","INT53_MIN","bigintToI53Checked","stackSave","stackRestore","stackAlloc","setTempRet0","ptrToString","exitJS","getHeapMax","growMemory","ENV","ERRNO_CODES","strError","DNS","Protocols","Sockets","timers","warnOnce","readEmAsmArgsArray","readEmAsmArgs","runEmAsmFunction","getExecutableName","keepRuntimeAlive","asyncLoad","alignMemory","mmapAlloc","wasmTable","getUniqueRunDependency","noExitRuntime","addOnPreRun","addOnPostRun","freeTableIndexes","functionsInTableMap","setValue","getValue","PATH","PATH_FS","UTF8Decoder","UTF8ArrayToString","UTF8ToString","stringToUTF8Array","stringToUTF8","lengthBytesUTF8","intArrayFromString","AsciiToString","UTF16Decoder","UTF16ToString","stringToUTF16","lengthBytesUTF16","UTF32ToString","stringToUTF32","lengthBytesUTF32","stringToUTF8OnStack","writeArrayToMemory","JSEvents","specialHTMLTargets","findCanvasEventTarget","currentFullscreenStrategy","restoreOldWindowedStyle","UNWIND_CACHE","ExitStatus","getEnvStrings","checkWasiClock","doReadv","doWritev","initRandomFill","randomFill","emSetImmediate","emClearImmediate_deps","emClearImmediate","promiseMap","uncaughtExceptionCount","exceptionLast","exceptionCaught","ExceptionInfo","findMatchingCatch","getExceptionMessageCommon","Browser","requestFullscreen","requestFullScreen","setCanvasSize","getUserMedia","createContext","getPreloadedImageData__data","wget","MONTH_DAYS_REGULAR","MONTH_DAYS_LEAP","MONTH_DAYS_REGULAR_CUMULATIVE","MONTH_DAYS_LEAP_CUMULATIVE","isLeapYear","ydayFromDate","SYSCALLS","preloadPlugins","FS_modeStringToFlags","FS_getMode","FS_stdin_getChar_buffer","FS_stdin_getChar","FS_readFile","FS_root","FS_mounts","FS_devices","FS_streams","FS_nextInode","FS_nameTable","FS_currentPath","FS_initialized","FS_ignorePermissions","FS_filesystems","FS_syncFSRequests","FS_readFiles","FS_lookupPath","FS_getPath","FS_hashName","FS_hashAddNode","FS_hashRemoveNode","FS_lookupNode","FS_createNode","FS_destroyNode","FS_isRoot","FS_isMountpoint","FS_isFile","FS_isDir","FS_isLink","FS_isChrdev","FS_isBlkdev","FS_isFIFO","FS_isSocket","FS_flagsToPermissionString","FS_nodePermissions","FS_mayLookup","FS_mayCreate","FS_mayDelete","FS_mayOpen","FS_checkOpExists","FS_nextfd","FS_getStreamChecked","FS_getStream","FS_createStream","FS_closeStream","FS_dupStream","FS_doSetAttr","FS_chrdev_stream_ops","FS_major","FS_minor","FS_makedev","FS_registerDevice","FS_getDevice","FS_getMounts","FS_syncfs","FS_mount","FS_unmount","FS_lookup","FS_mknod","FS_statfs","FS_statfsStream","FS_statfsNode","FS_create","FS_mkdir","FS_mkdev","FS_symlink","FS_rename","FS_rmdir","FS_readdir","FS_readlink","FS_stat","FS_fstat","FS_lstat","FS_doChmod","FS_chmod","FS_lchmod","FS_fchmod","FS_doChown","FS_chown","FS_lchown","FS_fchown","FS_doTruncate","FS_truncate","FS_ftruncate","FS_utime","FS_open","FS_close","FS_isClosed","FS_llseek","FS_read","FS_write","FS_mmap","FS_msync","FS_ioctl","FS_writeFile","FS_cwd","FS_chdir","FS_createDefaultDirectories","FS_createDefaultDevices","FS_createSpecialDirectories","FS_createStandardStreams","FS_staticInit","FS_init","FS_quit","FS_findObject","FS_analyzePath","FS_createFile","FS_forceLoadFile","FS_absolutePath","FS_createFolder","FS_createLink","FS_joinPath","FS_mmapAlloc","FS_standardizePath","TTY","PIPEFS","SOCKFS","tempFixedLengthArray","miniTempWebGLFloatBuffers","miniTempWebGLIntBuffers","GL","AL","GLUT","EGL","GLEW","IDBStore","SDL","SDL_gfx","allocateUTF8","allocateUTF8OnStack","print","printErr","jstoi_s","InternalError","BindingError","throwInternalError","throwBindingError","registeredTypes","awaitingDependencies","typeDependencies","tupleRegistrations","structRegistrations","sharedRegisterType","whenDependentTypesAreResolved","getTypeName","getFunctionName","heap32VectorToArray","requireRegisteredType","usesDestructorStack","checkArgCount","getRequiredArgCount","createJsInvoker","UnboundTypeError","GenericWireTypeSize","EmValType","EmValOptionalType","throwUnboundTypeError","ensureOverloadTable","exposePublicSymbol","replacePublicSymbol","createNamedFunction","embindRepr","registeredInstances","getBasestPointer","getInheritedInstance","registeredPointers","registerType","integerReadValueFromPointer","enumReadValueFromPointer","floatReadValueFromPointer","assertIntegerRange","readPointer","runDestructors","craftInvokerFunction","embind__requireFunction","genericPointerToWireType","constNoSmartPtrRawPointerToWireType","nonConstNoSmartPtrRawPointerToWireType","init_RegisteredPointer","RegisteredPointer","RegisteredPointer_fromWireType","runDestructor","releaseClassHandle","finalizationRegistry","detachFinalizer_deps","detachFinalizer","attachFinalizer","makeClassHandle","init_ClassHandle","ClassHandle","throwInstanceAlreadyDeleted","deletionQueue","flushPendingDeletes","delayFunction","RegisteredClass","shallowCopyInternalPointer","downcastPointer","upcastPointer","validateThis","char_0","char_9","makeLegalFunctionName","emval_freelist","emval_handles","emval_symbols","getStringOrSymbol","Emval","emval_get_global","emval_returnValue","emval_lookupTypes","emval_methodCallers","emval_addMethodCaller"];cm.forEach(pe),t.incrementExceptionRefcount=sm,t.decrementExceptionRefcount=am,t.getExceptionMessage=Vu;function um(){te("fetchSettings")}var Wu={695928:()=>{typeof t<"u"&&"mjDISABLESTRING mjENABLESTRING mjFRAMESTRING mjLABELSTRING mjRNDSTRING mjTIMERSTRING mjVISSTRING".split(" ").forEach(function(a){Object.defineProperty(t,a,{get:function(){return t["get_"+a]()},set:function(l){},enumerable:!0,configurable:!0})})}},Xu=B("___getTypeName"),Vo=B("_malloc"),Wo=B("_fflush"),vi=B("_free"),Xo=B("_emscripten_stack_get_end"),ju=B("_strerror"),Ae=B("_setThrew"),qu=B("__emscripten_tempret_set"),Yu=B("_emscripten_stack_init"),Ku=B("__emscripten_stack_restore"),$u=B("__emscripten_stack_alloc"),Zu=B("_emscripten_stack_get_current"),jo=B("___cxa_decrement_exception_refcount"),Aa=B("___cxa_increment_exception_refcount"),Ju=B("___get_exception_message"),Qu=B("___cxa_can_catch"),eh=B("___cxa_get_exception_ptr");function hm(a){Xu=ot("__getTypeName",1),Vo=ot("malloc",1),Wo=ot("fflush",1),vi=ot("free",1),Xo=a.emscripten_stack_get_end,a.emscripten_stack_get_base,ju=ot("strerror",1),Ae=ot("setThrew",2),qu=ot("_emscripten_tempret_set",1),Yu=a.emscripten_stack_init,a.emscripten_stack_get_free,Ku=a._emscripten_stack_restore,$u=a._emscripten_stack_alloc,Zu=a.emscripten_stack_get_current,jo=ot("__cxa_decrement_exception_refcount",1),Aa=ot("__cxa_increment_exception_refcount",1),Ju=ot("__get_exception_message",3),Qu=ot("__cxa_can_catch",3),eh=ot("__cxa_get_exception_ptr",1)}var th={__assert_fail:_t,__cxa_begin_catch:bt,__cxa_current_primary_exception:je,__cxa_end_catch:Vt,__cxa_find_matching_catch_2:Ms,__cxa_find_matching_catch_3:fr,__cxa_rethrow:pr,__cxa_rethrow_primary_exception:En,__cxa_throw:Ki,__cxa_uncaught_exceptions:Ur,__resumeException:Or,__syscall_dup3:Dt,__syscall_fcntl64:Wt,__syscall_fstat64:mn,__syscall_ioctl:st,__syscall_lstat64:bn,__syscall_newfstatat:kt,__syscall_openat:Ni,__syscall_stat64:_n,_abort_js:Br,_embind_register_bigint:c0,_embind_register_bool:u0,_embind_register_class:A0,_embind_register_class_class_function:L0,_embind_register_class_constructor:I0,_embind_register_class_function:D0,_embind_register_class_property:N0,_embind_register_constant:F0,_embind_register_emval:Lu,_embind_register_enum:O0,_embind_register_enum_value:k0,_embind_register_float:z0,_embind_register_function:H0,_embind_register_integer:G0,_embind_register_memory_view:V0,_embind_register_optional:X0,_embind_register_std_string:j0,_embind_register_std_wstring:Q0,_embind_register_user_type:ep,_embind_register_void:tp,_emscripten_throw_longjmp:np,_emval_as:ip,_emval_as_int64:rp,_emval_call:sp,_emval_call_method:op,_emval_decref:zo,_emval_get_global:lp,_emval_get_method_caller:hp,_emval_get_property:dp,_emval_incref:fp,_emval_is_number:pp,_emval_is_string:mp,_emval_new_array:_p,_emval_new_cstring:gp,_emval_run_destructors:vp,_emval_take_value:yp,_emval_throw:bp,_localtime_js:Tp,_mktime_js:Ap,_tzset_js:Rp,clock_time_get:Pp,emscripten_asm_const_int:Dp,emscripten_date_now:ku,emscripten_get_heap_max:Np,emscripten_get_now:Ou,emscripten_resize_heap:Op,environ_get:Bp,environ_sizes_get:zp,exit:Vp,fd_close:Wp,fd_read:jp,fd_seek:qp,fd_write:Kp,invoke_ddd:X_,invoke_dddi:n_,invoke_dddidi:i_,invoke_ddidi:t_,invoke_di:r_,invoke_didd:N_,invoke_dii:jm,invoke_diii:Tm,invoke_diiii:e_,invoke_diiiidd:Jm,invoke_diiiidi:Cm,invoke_diiiii:bm,invoke_diiiiii:Fm,invoke_diiiiiii:s_,invoke_diiiiiiiii:Dm,invoke_diiiiiiiiiiii:Nm,invoke_fiii:Q_,invoke_i:xm,invoke_id:v_,invoke_ii:pm,invoke_iid:m_,invoke_iidiii:Vm,invoke_iidiiid:Hm,invoke_iidiiiiidi:Wm,invoke_iii:dm,invoke_iiid:Xm,invoke_iiididdddddd:Gm,invoke_iiidiiiiiiii:zm,invoke_iiii:gm,invoke_iiiidddiiiii:o_,invoke_iiiii:wm,invoke_iiiiid:L_,invoke_iiiiii:M_,invoke_iiiiiii:g_,invoke_iiiiiiii:p_,invoke_iiiiiiiidd:I_,invoke_iiiiiiiii:Zm,invoke_iiiiiiiiid:W_,invoke_iiiiiiiiii:x_,invoke_iiiiiiiiiidddiiiiiiiii:Bm,invoke_iiiiiiiiiii:y_,invoke_iiiiiiiiiiii:eg,invoke_iiiiiiiiiiiii:J_,invoke_iiiiiiiiiiiiii:O_,invoke_iiij:S_,invoke_iiji:b_,invoke_j:$_,invoke_ji:G_,invoke_jiiii:E_,invoke_jij:k_,invoke_v:_m,invoke_vi:mm,invoke_vid:__,invoke_viddd:T_,invoke_vidddd:A_,invoke_vidi:Qm,invoke_vidiii:Om,invoke_vif:Y_,invoke_vii:ym,invoke_viid:Km,invoke_viiddidi:P_,invoke_viiddii:a_,invoke_viidi:Ym,invoke_viidii:Rm,invoke_viidiii:d_,invoke_viidiiid:u_,invoke_viidiiiii:km,invoke_viidiiiiidi:f_,invoke_viidiiiiiiii:Um,invoke_viii:fm,invoke_viiid:Lm,invoke_viiidd:R_,invoke_viiidi:qm,invoke_viiididdddddd:h_,invoke_viiidiiiiiiii:c_,invoke_viiii:Mm,invoke_viiiiddd:C_,invoke_viiiidi:j_,invoke_viiiifi:q_,invoke_viiiii:vm,invoke_viiiiid:Pm,invoke_viiiiii:Sm,invoke_viiiiiii:Am,invoke_viiiiiiii:$m,invoke_viiiiiiiii:D_,invoke_viiiiiiiiii:F_,invoke_viiiiiiiiiidddiiiiiiiii:l_,invoke_viiiiiiiiiiid:Im,invoke_viiiiiiiiiiii:V_,invoke_viiiiiiiiiiiii:B_,invoke_viiiiiiiiiiiiii:z_,invoke_viiiiiiiiiiiiiii:tg,invoke_viiiiiiiiiiiiiiiiii:H_,invoke_viiij:Em,invoke_viij:K_,invoke_viijii:Z_,invoke_vij:U_,invoke_vijjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjj:w_,llvm_eh_typeid_for:$p},xr=await se();function dm(a,l,u){var p=H();try{return Ce(a)(l,u)}catch(v){if(W(p),!(v instanceof N))throw v;Ae(1,0)}}function fm(a,l,u,p){var v=H();try{Ce(a)(l,u,p)}catch(M){if(W(v),!(M instanceof N))throw M;Ae(1,0)}}function pm(a,l){var u=H();try{return Ce(a)(l)}catch(p){if(W(u),!(p instanceof N))throw p;Ae(1,0)}}function mm(a,l){var u=H();try{Ce(a)(l)}catch(p){if(W(u),!(p instanceof N))throw p;Ae(1,0)}}function _m(a){var l=H();try{Ce(a)()}catch(u){if(W(l),!(u instanceof N))throw u;Ae(1,0)}}function gm(a,l,u,p){var v=H();try{return Ce(a)(l,u,p)}catch(M){if(W(v),!(M instanceof N))throw M;Ae(1,0)}}function vm(a,l,u,p,v,M){var A=H();try{Ce(a)(l,u,p,v,M)}catch(P){if(W(A),!(P instanceof N))throw P;Ae(1,0)}}function ym(a,l,u){var p=H();try{Ce(a)(l,u)}catch(v){if(W(p),!(v instanceof N))throw v;Ae(1,0)}}function bm(a,l,u,p,v,M){var A=H();try{return Ce(a)(l,u,p,v,M)}catch(P){if(W(A),!(P instanceof N))throw P;Ae(1,0)}}function xm(a){var l=H();try{return Ce(a)()}catch(u){if(W(l),!(u instanceof N))throw u;Ae(1,0)}}function Sm(a,l,u,p,v,M,A){var P=H();try{Ce(a)(l,u,p,v,M,A)}catch(k){if(W(P),!(k instanceof N))throw k;Ae(1,0)}}function Mm(a,l,u,p,v){var M=H();try{Ce(a)(l,u,p,v)}catch(A){if(W(M),!(A instanceof N))throw A;Ae(1,0)}}function Em(a,l,u,p,v){var M=H();try{Ce(a)(l,u,p,v)}catch(A){if(W(M),!(A instanceof N))throw A;Ae(1,0)}}function wm(a,l,u,p,v){var M=H();try{return Ce(a)(l,u,p,v)}catch(A){if(W(M),!(A instanceof N))throw A;Ae(1,0)}}function Tm(a,l,u,p){var v=H();try{return Ce(a)(l,u,p)}catch(M){if(W(v),!(M instanceof N))throw M;Ae(1,0)}}function Am(a,l,u,p,v,M,A,P){var k=H();try{Ce(a)(l,u,p,v,M,A,P)}catch($){if(W(k),!($ instanceof N))throw $;Ae(1,0)}}function Rm(a,l,u,p,v,M){var A=H();try{Ce(a)(l,u,p,v,M)}catch(P){if(W(A),!(P instanceof N))throw P;Ae(1,0)}}function Cm(a,l,u,p,v,M,A){var P=H();try{return Ce(a)(l,u,p,v,M,A)}catch(k){if(W(P),!(k instanceof N))throw k;Ae(1,0)}}function Pm(a,l,u,p,v,M,A){var P=H();try{Ce(a)(l,u,p,v,M,A)}catch(k){if(W(P),!(k instanceof N))throw k;Ae(1,0)}}function Lm(a,l,u,p,v){var M=H();try{Ce(a)(l,u,p,v)}catch(A){if(W(M),!(A instanceof N))throw A;Ae(1,0)}}function Im(a,l,u,p,v,M,A,P,k,$,ae,fe,xe){var ve=H();try{Ce(a)(l,u,p,v,M,A,P,k,$,ae,fe,xe)}catch(we){if(W(ve),!(we instanceof N))throw we;Ae(1,0)}}function Dm(a,l,u,p,v,M,A,P,k,$){var ae=H();try{return Ce(a)(l,u,p,v,M,A,P,k,$)}catch(fe){if(W(ae),!(fe instanceof N))throw fe;Ae(1,0)}}function Nm(a,l,u,p,v,M,A,P,k,$,ae,fe,xe){var ve=H();try{return Ce(a)(l,u,p,v,M,A,P,k,$,ae,fe,xe)}catch(we){if(W(ve),!(we instanceof N))throw we;Ae(1,0)}}function Fm(a,l,u,p,v,M,A){var P=H();try{return Ce(a)(l,u,p,v,M,A)}catch(k){if(W(P),!(k instanceof N))throw k;Ae(1,0)}}function Um(a,l,u,p,v,M,A,P,k,$,ae,fe){var xe=H();try{Ce(a)(l,u,p,v,M,A,P,k,$,ae,fe)}catch(ve){if(W(xe),!(ve instanceof N))throw ve;Ae(1,0)}}function Om(a,l,u,p,v,M){var A=H();try{Ce(a)(l,u,p,v,M)}catch(P){if(W(A),!(P instanceof N))throw P;Ae(1,0)}}function km(a,l,u,p,v,M,A,P,k){var $=H();try{Ce(a)(l,u,p,v,M,A,P,k)}catch(ae){if(W($),!(ae instanceof N))throw ae;Ae(1,0)}}function Bm(a,l,u,p,v,M,A,P,k,$,ae,fe,xe,ve,we,dt,Ct,At,$t,Bt,wn,cn){var Pn=H();try{return Ce(a)(l,u,p,v,M,A,P,k,$,ae,fe,xe,ve,we,dt,Ct,At,$t,Bt,wn,cn)}catch(Yt){if(W(Pn),!(Yt instanceof N))throw Yt;Ae(1,0)}}function zm(a,l,u,p,v,M,A,P,k,$,ae,fe){var xe=H();try{return Ce(a)(l,u,p,v,M,A,P,k,$,ae,fe)}catch(ve){if(W(xe),!(ve instanceof N))throw ve;Ae(1,0)}}function Hm(a,l,u,p,v,M,A){var P=H();try{return Ce(a)(l,u,p,v,M,A)}catch(k){if(W(P),!(k instanceof N))throw k;Ae(1,0)}}function Gm(a,l,u,p,v,M,A,P,k,$,ae,fe){var xe=H();try{return Ce(a)(l,u,p,v,M,A,P,k,$,ae,fe)}catch(ve){if(W(xe),!(ve instanceof N))throw ve;Ae(1,0)}}function Vm(a,l,u,p,v,M){var A=H();try{return Ce(a)(l,u,p,v,M)}catch(P){if(W(A),!(P instanceof N))throw P;Ae(1,0)}}function Wm(a,l,u,p,v,M,A,P,k,$){var ae=H();try{return Ce(a)(l,u,p,v,M,A,P,k,$)}catch(fe){if(W(ae),!(fe instanceof N))throw fe;Ae(1,0)}}function Xm(a,l,u,p){var v=H();try{return Ce(a)(l,u,p)}catch(M){if(W(v),!(M instanceof N))throw M;Ae(1,0)}}function jm(a,l,u){var p=H();try{return Ce(a)(l,u)}catch(v){if(W(p),!(v instanceof N))throw v;Ae(1,0)}}function qm(a,l,u,p,v,M){var A=H();try{Ce(a)(l,u,p,v,M)}catch(P){if(W(A),!(P instanceof N))throw P;Ae(1,0)}}function Ym(a,l,u,p,v){var M=H();try{Ce(a)(l,u,p,v)}catch(A){if(W(M),!(A instanceof N))throw A;Ae(1,0)}}function Km(a,l,u,p){var v=H();try{Ce(a)(l,u,p)}catch(M){if(W(v),!(M instanceof N))throw M;Ae(1,0)}}function $m(a,l,u,p,v,M,A,P,k){var $=H();try{Ce(a)(l,u,p,v,M,A,P,k)}catch(ae){if(W($),!(ae instanceof N))throw ae;Ae(1,0)}}function Zm(a,l,u,p,v,M,A,P,k){var $=H();try{return Ce(a)(l,u,p,v,M,A,P,k)}catch(ae){if(W($),!(ae instanceof N))throw ae;Ae(1,0)}}function Jm(a,l,u,p,v,M,A){var P=H();try{return Ce(a)(l,u,p,v,M,A)}catch(k){if(W(P),!(k instanceof N))throw k;Ae(1,0)}}function Qm(a,l,u,p){var v=H();try{Ce(a)(l,u,p)}catch(M){if(W(v),!(M instanceof N))throw M;Ae(1,0)}}function e_(a,l,u,p,v){var M=H();try{return Ce(a)(l,u,p,v)}catch(A){if(W(M),!(A instanceof N))throw A;Ae(1,0)}}function t_(a,l,u,p,v){var M=H();try{return Ce(a)(l,u,p,v)}catch(A){if(W(M),!(A instanceof N))throw A;Ae(1,0)}}function n_(a,l,u,p){var v=H();try{return Ce(a)(l,u,p)}catch(M){if(W(v),!(M instanceof N))throw M;Ae(1,0)}}function i_(a,l,u,p,v,M){var A=H();try{return Ce(a)(l,u,p,v,M)}catch(P){if(W(A),!(P instanceof N))throw P;Ae(1,0)}}function r_(a,l){var u=H();try{return Ce(a)(l)}catch(p){if(W(u),!(p instanceof N))throw p;Ae(1,0)}}function s_(a,l,u,p,v,M,A,P){var k=H();try{return Ce(a)(l,u,p,v,M,A,P)}catch($){if(W(k),!($ instanceof N))throw $;Ae(1,0)}}function a_(a,l,u,p,v,M,A){var P=H();try{Ce(a)(l,u,p,v,M,A)}catch(k){if(W(P),!(k instanceof N))throw k;Ae(1,0)}}function o_(a,l,u,p,v,M,A,P,k,$,ae,fe){var xe=H();try{return Ce(a)(l,u,p,v,M,A,P,k,$,ae,fe)}catch(ve){if(W(xe),!(ve instanceof N))throw ve;Ae(1,0)}}function l_(a,l,u,p,v,M,A,P,k,$,ae,fe,xe,ve,we,dt,Ct,At,$t,Bt,wn,cn,Pn){var Yt=H();try{Ce(a)(l,u,p,v,M,A,P,k,$,ae,fe,xe,ve,we,dt,Ct,At,$t,Bt,wn,cn,Pn)}catch(Sr){if(W(Yt),!(Sr instanceof N))throw Sr;Ae(1,0)}}function c_(a,l,u,p,v,M,A,P,k,$,ae,fe,xe){var ve=H();try{Ce(a)(l,u,p,v,M,A,P,k,$,ae,fe,xe)}catch(we){if(W(ve),!(we instanceof N))throw we;Ae(1,0)}}function u_(a,l,u,p,v,M,A,P){var k=H();try{Ce(a)(l,u,p,v,M,A,P)}catch($){if(W(k),!($ instanceof N))throw $;Ae(1,0)}}function h_(a,l,u,p,v,M,A,P,k,$,ae,fe,xe){var ve=H();try{Ce(a)(l,u,p,v,M,A,P,k,$,ae,fe,xe)}catch(we){if(W(ve),!(we instanceof N))throw we;Ae(1,0)}}function d_(a,l,u,p,v,M,A){var P=H();try{Ce(a)(l,u,p,v,M,A)}catch(k){if(W(P),!(k instanceof N))throw k;Ae(1,0)}}function f_(a,l,u,p,v,M,A,P,k,$,ae){var fe=H();try{Ce(a)(l,u,p,v,M,A,P,k,$,ae)}catch(xe){if(W(fe),!(xe instanceof N))throw xe;Ae(1,0)}}function p_(a,l,u,p,v,M,A,P){var k=H();try{return Ce(a)(l,u,p,v,M,A,P)}catch($){if(W(k),!($ instanceof N))throw $;Ae(1,0)}}function m_(a,l,u){var p=H();try{return Ce(a)(l,u)}catch(v){if(W(p),!(v instanceof N))throw v;Ae(1,0)}}function __(a,l,u){var p=H();try{Ce(a)(l,u)}catch(v){if(W(p),!(v instanceof N))throw v;Ae(1,0)}}function g_(a,l,u,p,v,M,A){var P=H();try{return Ce(a)(l,u,p,v,M,A)}catch(k){if(W(P),!(k instanceof N))throw k;Ae(1,0)}}function v_(a,l){var u=H();try{return Ce(a)(l)}catch(p){if(W(u),!(p instanceof N))throw p;Ae(1,0)}}function y_(a,l,u,p,v,M,A,P,k,$,ae){var fe=H();try{return Ce(a)(l,u,p,v,M,A,P,k,$,ae)}catch(xe){if(W(fe),!(xe instanceof N))throw xe;Ae(1,0)}}function b_(a,l,u,p){var v=H();try{return Ce(a)(l,u,p)}catch(M){if(W(v),!(M instanceof N))throw M;Ae(1,0)}}function x_(a,l,u,p,v,M,A,P,k,$){var ae=H();try{return Ce(a)(l,u,p,v,M,A,P,k,$)}catch(fe){if(W(ae),!(fe instanceof N))throw fe;Ae(1,0)}}function S_(a,l,u,p){var v=H();try{return Ce(a)(l,u,p)}catch(M){if(W(v),!(M instanceof N))throw M;Ae(1,0)}}function M_(a,l,u,p,v,M){var A=H();try{return Ce(a)(l,u,p,v,M)}catch(P){if(W(A),!(P instanceof N))throw P;Ae(1,0)}}function E_(a,l,u,p,v){var M=H();try{return Ce(a)(l,u,p,v)}catch(A){if(W(M),!(A instanceof N))throw A;return Ae(1,0),0n}}function w_(a,l,u,p,v,M,A,P,k,$,ae,fe,xe,ve,we,dt,Ct,At,$t,Bt,wn,cn,Pn,Yt,Sr,sg,ag,og,lg,cg,ug,hg,dg,fg,pg,mg,_g,gg,vg,yg,bg,xg,Sg,Mg,Eg,wg,Tg,Ag,Rg,Cg,Pg,Lg,Ig,Dg,Ng,Fg,Ug,Og,kg,Bg,zg,Hg,Gg,Vg,Wg,Xg,jg,qg,Yg,Kg,$g,Zg,Jg,Qg,ev,tv,nv,iv,rv,sv,av,ov,lv,cv,uv,hv){var dv=H();try{Ce(a)(l,u,p,v,M,A,P,k,$,ae,fe,xe,ve,we,dt,Ct,At,$t,Bt,wn,cn,Pn,Yt,Sr,sg,ag,og,lg,cg,ug,hg,dg,fg,pg,mg,_g,gg,vg,yg,bg,xg,Sg,Mg,Eg,wg,Tg,Ag,Rg,Cg,Pg,Lg,Ig,Dg,Ng,Fg,Ug,Og,kg,Bg,zg,Hg,Gg,Vg,Wg,Xg,jg,qg,Yg,Kg,$g,Zg,Jg,Qg,ev,tv,nv,iv,rv,sv,av,ov,lv,cv,uv,hv)}catch(ih){if(W(dv),!(ih instanceof N))throw ih;Ae(1,0)}}function T_(a,l,u,p,v){var M=H();try{Ce(a)(l,u,p,v)}catch(A){if(W(M),!(A instanceof N))throw A;Ae(1,0)}}function A_(a,l,u,p,v,M){var A=H();try{Ce(a)(l,u,p,v,M)}catch(P){if(W(A),!(P instanceof N))throw P;Ae(1,0)}}function R_(a,l,u,p,v,M){var A=H();try{Ce(a)(l,u,p,v,M)}catch(P){if(W(A),!(P instanceof N))throw P;Ae(1,0)}}function C_(a,l,u,p,v,M,A,P){var k=H();try{Ce(a)(l,u,p,v,M,A,P)}catch($){if(W(k),!($ instanceof N))throw $;Ae(1,0)}}function P_(a,l,u,p,v,M,A,P){var k=H();try{Ce(a)(l,u,p,v,M,A,P)}catch($){if(W(k),!($ instanceof N))throw $;Ae(1,0)}}function L_(a,l,u,p,v,M){var A=H();try{return Ce(a)(l,u,p,v,M)}catch(P){if(W(A),!(P instanceof N))throw P;Ae(1,0)}}function I_(a,l,u,p,v,M,A,P,k,$){var ae=H();try{return Ce(a)(l,u,p,v,M,A,P,k,$)}catch(fe){if(W(ae),!(fe instanceof N))throw fe;Ae(1,0)}}function D_(a,l,u,p,v,M,A,P,k,$){var ae=H();try{Ce(a)(l,u,p,v,M,A,P,k,$)}catch(fe){if(W(ae),!(fe instanceof N))throw fe;Ae(1,0)}}function N_(a,l,u,p){var v=H();try{return Ce(a)(l,u,p)}catch(M){if(W(v),!(M instanceof N))throw M;Ae(1,0)}}function F_(a,l,u,p,v,M,A,P,k,$,ae){var fe=H();try{Ce(a)(l,u,p,v,M,A,P,k,$,ae)}catch(xe){if(W(fe),!(xe instanceof N))throw xe;Ae(1,0)}}function U_(a,l,u){var p=H();try{Ce(a)(l,u)}catch(v){if(W(p),!(v instanceof N))throw v;Ae(1,0)}}function O_(a,l,u,p,v,M,A,P,k,$,ae,fe,xe,ve){var we=H();try{return Ce(a)(l,u,p,v,M,A,P,k,$,ae,fe,xe,ve)}catch(dt){if(W(we),!(dt instanceof N))throw dt;Ae(1,0)}}function k_(a,l,u){var p=H();try{return Ce(a)(l,u)}catch(v){if(W(p),!(v instanceof N))throw v;return Ae(1,0),0n}}function B_(a,l,u,p,v,M,A,P,k,$,ae,fe,xe,ve){var we=H();try{Ce(a)(l,u,p,v,M,A,P,k,$,ae,fe,xe,ve)}catch(dt){if(W(we),!(dt instanceof N))throw dt;Ae(1,0)}}function z_(a,l,u,p,v,M,A,P,k,$,ae,fe,xe,ve,we){var dt=H();try{Ce(a)(l,u,p,v,M,A,P,k,$,ae,fe,xe,ve,we)}catch(Ct){if(W(dt),!(Ct instanceof N))throw Ct;Ae(1,0)}}function H_(a,l,u,p,v,M,A,P,k,$,ae,fe,xe,ve,we,dt,Ct,At,$t){var Bt=H();try{Ce(a)(l,u,p,v,M,A,P,k,$,ae,fe,xe,ve,we,dt,Ct,At,$t)}catch(wn){if(W(Bt),!(wn instanceof N))throw wn;Ae(1,0)}}function G_(a,l){var u=H();try{return Ce(a)(l)}catch(p){if(W(u),!(p instanceof N))throw p;return Ae(1,0),0n}}function V_(a,l,u,p,v,M,A,P,k,$,ae,fe,xe){var ve=H();try{Ce(a)(l,u,p,v,M,A,P,k,$,ae,fe,xe)}catch(we){if(W(ve),!(we instanceof N))throw we;Ae(1,0)}}function W_(a,l,u,p,v,M,A,P,k,$){var ae=H();try{return Ce(a)(l,u,p,v,M,A,P,k,$)}catch(fe){if(W(ae),!(fe instanceof N))throw fe;Ae(1,0)}}function X_(a,l,u){var p=H();try{return Ce(a)(l,u)}catch(v){if(W(p),!(v instanceof N))throw v;Ae(1,0)}}function j_(a,l,u,p,v,M,A){var P=H();try{Ce(a)(l,u,p,v,M,A)}catch(k){if(W(P),!(k instanceof N))throw k;Ae(1,0)}}function q_(a,l,u,p,v,M,A){var P=H();try{Ce(a)(l,u,p,v,M,A)}catch(k){if(W(P),!(k instanceof N))throw k;Ae(1,0)}}function Y_(a,l,u){var p=H();try{Ce(a)(l,u)}catch(v){if(W(p),!(v instanceof N))throw v;Ae(1,0)}}function K_(a,l,u,p){var v=H();try{Ce(a)(l,u,p)}catch(M){if(W(v),!(M instanceof N))throw M;Ae(1,0)}}function $_(a){var l=H();try{return Ce(a)()}catch(u){if(W(l),!(u instanceof N))throw u;return Ae(1,0),0n}}function Z_(a,l,u,p,v,M){var A=H();try{Ce(a)(l,u,p,v,M)}catch(P){if(W(A),!(P instanceof N))throw P;Ae(1,0)}}function J_(a,l,u,p,v,M,A,P,k,$,ae,fe,xe){var ve=H();try{return Ce(a)(l,u,p,v,M,A,P,k,$,ae,fe,xe)}catch(we){if(W(ve),!(we instanceof N))throw we;Ae(1,0)}}function Q_(a,l,u,p){var v=H();try{return Ce(a)(l,u,p)}catch(M){if(W(v),!(M instanceof N))throw M;Ae(1,0)}}function eg(a,l,u,p,v,M,A,P,k,$,ae,fe){var xe=H();try{return Ce(a)(l,u,p,v,M,A,P,k,$,ae,fe)}catch(ve){if(W(xe),!(ve instanceof N))throw ve;Ae(1,0)}}function tg(a,l,u,p,v,M,A,P,k,$,ae,fe,xe,ve,we,dt){var Ct=H();try{Ce(a)(l,u,p,v,M,A,P,k,$,ae,fe,xe,ve,we,dt)}catch(At){if(W(Ct),!(At instanceof N))throw At;Ae(1,0)}}var nh;function ng(){Yu(),D()}function qo(){if(rt>0){gt=qo;return}if(ng(),Xe(),rt>0){gt=qo;return}function a(){R(!nh),nh=!0,t.calledRun=!0,!F&&(et(),ye?.(t),t.onRuntimeInitialized?.(),ie("onRuntimeInitialized"),R(!t._main,'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'),_e())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),a()},1)):a(),G()}function ig(){var a=L,l=U,u=!1;L=U=p=>{u=!0};try{Wo(0),["stdout","stderr"].forEach(p=>{var v=w.analyzePath("/dev/"+p);if(v){var M=v.object,A=M.rdev,P=Z.ttys[A];P?.output?.length&&(u=!0)}})}catch{}L=a,U=l,u&&Le("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.")}function rg(){if(t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();ie("preInit")}rg(),qo(),he?e=t:e=new Promise((a,l)=>{ye=a,Ye=l});for(const a of Object.keys(t))a in i||Object.defineProperty(i,a,{configurable:!0,get(){ht(`Access to module property ('${a}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`)}});return e});const o1=""+new URL("mujoco-1-BvC7ZGEk.bin",import.meta.url).href,l1=""+new URL("mujoco-2-DDWJn1L0.bin",import.meta.url).href,c1=""+new URL("mujoco-3-H_DjRLH8.bin",import.meta.url).href,u1=`<?xml version='1.0' encoding='utf-8'?>\r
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
    <geom name="gauge_lens_barrel" type="cylinder" fromto="-0.46 0 1.092 -0.46 0 1.111" size="0.018" material="rubber" />\r
    <geom name="gauge_camera_case" type="box" pos="-0.46 0 1.139" size="0.036 0.028 0.028" material="instrument" />\r
    <geom name="gauge_fin0" type="box" pos="-0.46 0 1.119" size="0.038 0.029 0.0015" material="edge_steel" />\r
    <geom name="gauge_fin1" type="box" pos="-0.46 0 1.131" size="0.038 0.029 0.0015" material="edge_steel" />\r
    <geom name="gauge_fin2" type="box" pos="-0.46 0 1.143" size="0.038 0.029 0.0015" material="edge_steel" />\r
    <geom name="gauge_fin3" type="box" pos="-0.46 0 1.155" size="0.038 0.029 0.0015" material="edge_steel" />\r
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
    <geom name="vframe_railLow" type="box" pos="-0.11 0.177 0.141" size="0.17 0.012 0.012" rgba="0.46 0.54 0.62 1" />\r
    <geom name="vframe_armB" type="box" pos="-0.12 0.0885 0.141" size="0.012 0.0885 0.012" rgba="0.46 0.54 0.62 1" />\r
    <camera name="gauge" pos="-0.46 0 1.09" xyaxes="0 -1 0 1 0 0" fovy="20.7777156" resolution="2592 1944" />\r
    <camera name="top" pos="-0.12 0 1.09" xyaxes="0 -1 0 1 0 0" fovy="20.7777156" resolution="2592 1944" />\r
    <geom name="top_lens_barrel" type="cylinder" fromto="-0.12 0 1.092 -0.12 0 1.111" size="0.018" material="rubber" />\r
    <geom name="top_camera_case" type="box" pos="-0.12 0 1.139" size="0.036 0.028 0.028" material="instrument" />\r
    <geom name="top_fin0" type="box" pos="-0.12 0 1.119" size="0.038 0.029 0.0015" material="edge_steel" />\r
    <geom name="top_fin1" type="box" pos="-0.12 0 1.131" size="0.038 0.029 0.0015" material="edge_steel" />\r
    <geom name="top_fin2" type="box" pos="-0.12 0 1.143" size="0.038 0.029 0.0015" material="edge_steel" />\r
    <geom name="top_fin3" type="box" pos="-0.12 0 1.155" size="0.038 0.029 0.0015" material="edge_steel" />\r
    <geom name="top_camera_lamp" type="box" pos="-0.09 0.029 1.139" size="0.003 0.001 0.006" material="light_teal" />\r
    <camera name="bottom" pos="-0.12 0 0.19" xyaxes="0 -1 0 -1 0 0" fovy="20.7777156" resolution="2592 1944" />\r
    <geom name="bottom_lens_barrel" type="cylinder" fromto="-0.12 0 0.188 -0.12 0 0.169" size="0.018" material="rubber" />\r
    <geom name="bottom_camera_case" type="box" pos="-0.12 0 0.141" size="0.036 0.028 0.028" material="instrument" />\r
    <geom name="bottom_fin0" type="box" pos="-0.12 0 0.121" size="0.038 0.029 0.0015" material="edge_steel" />\r
    <geom name="bottom_fin1" type="box" pos="-0.12 0 0.133" size="0.038 0.029 0.0015" material="edge_steel" />\r
    <geom name="bottom_fin2" type="box" pos="-0.12 0 0.145" size="0.038 0.029 0.0015" material="edge_steel" />\r
    <geom name="bottom_fin3" type="box" pos="-0.12 0 0.157" size="0.038 0.029 0.0015" material="edge_steel" />\r
    <geom name="bottom_camera_lamp" type="box" pos="-0.09 0.029 0.141" size="0.003 0.001 0.006" material="light_teal" />\r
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
`;var On=Uint8Array,Yn=Uint16Array,Nc=Int32Array,Fc=new On([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Uc=new On([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),sh=new On([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),qd=function(i,e){for(var t=new Yn(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new Nc(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},Yd=qd(Fc,2),h1=Yd.b,Dl=Yd.r;h1[28]=258,Dl[258]=28;var d1=qd(Uc,0),ah=d1.r,Nl=new Yn(32768);for(var Jt=0;Jt<32768;++Jt){var $i=(Jt&43690)>>1|(Jt&21845)<<1;$i=($i&52428)>>2|($i&13107)<<2,$i=($i&61680)>>4|($i&3855)<<4,Nl[Jt]=(($i&65280)>>8|($i&255)<<8)>>1}var Ys=(function(i,e,t){for(var n=i.length,r=0,s=new Yn(e);r<n;++r)i[r]&&++s[i[r]-1];var o=new Yn(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var c;if(t){c=new Yn(1<<e);var h=15-e;for(r=0;r<n;++r)if(i[r])for(var d=r<<4|i[r],f=e-i[r],m=o[i[r]-1]++<<f,_=m|(1<<f)-1;m<=_;++m)c[Nl[m]>>h]=d}else for(c=new Yn(n),r=0;r<n;++r)i[r]&&(c[r]=Nl[o[i[r]-1]++]>>15-i[r]);return c}),Ir=new On(288);for(var Jt=0;Jt<144;++Jt)Ir[Jt]=8;for(var Jt=144;Jt<256;++Jt)Ir[Jt]=9;for(var Jt=256;Jt<280;++Jt)Ir[Jt]=7;for(var Jt=280;Jt<288;++Jt)Ir[Jt]=8;var _o=new On(32);for(var Jt=0;Jt<32;++Jt)_o[Jt]=5;var f1=Ys(Ir,9,0),p1=Ys(_o,5,0),Kd=function(i){return(i+7)/8|0},$d=function(i,e,t){return(t==null||t>i.length)&&(t=i.length),new On(i.subarray(e,t))},m1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Co=function(i,e,t){var n=new Error(e||m1[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Co),!t)throw n;return n},Fi=function(i,e,t){t<<=e&7;var n=e/8|0;i[n]|=t,i[n+1]|=t>>8},Rs=function(i,e,t){t<<=e&7;var n=e/8|0;i[n]|=t,i[n+1]|=t>>8,i[n+2]|=t>>16},Yo=function(i,e){for(var t=[],n=0;n<i.length;++n)i[n]&&t.push({s:n,f:i[n]});var r=t.length,s=t.slice();if(!r)return{t:Jd,l:0};if(r==1){var o=new On(t[0].s+1);return o[t[0].s]=1,{t:o,l:1}}t.sort(function(F,R){return F.f-R.f}),t.push({s:-1,f:25001});var c=t[0],h=t[1],d=0,f=1,m=2;for(t[0]={s:-1,f:c.f+h.f,l:c,r:h};f!=r-1;)c=t[t[d].f<t[m].f?d++:m++],h=t[d!=f&&t[d].f<t[m].f?d++:m++],t[f++]={s:-1,f:c.f+h.f,l:c,r:h};for(var _=s[0].s,n=1;n<r;++n)s[n].s>_&&(_=s[n].s);var g=new Yn(_+1),S=Fl(t[f-1],g,0);if(S>e){var n=0,T=0,y=S-e,b=1<<y;for(s.sort(function(R,E){return g[E.s]-g[R.s]||R.f-E.f});n<r;++n){var L=s[n].s;if(g[L]>e)T+=b-(1<<S-g[L]),g[L]=e;else break}for(T>>=y;T>0;){var U=s[n].s;g[U]<e?T-=1<<e-g[U]++-1:++n}for(;n>=0&&T;--n){var I=s[n].s;g[I]==e&&(--g[I],++T)}S=e}return{t:new On(g),l:S}},Fl=function(i,e,t){return i.s==-1?Math.max(Fl(i.l,e,t+1),Fl(i.r,e,t+1)):e[i.s]=t},oh=function(i){for(var e=i.length;e&&!i[--e];);for(var t=new Yn(++e),n=0,r=i[0],s=1,o=function(h){t[n++]=h},c=1;c<=e;++c)if(i[c]==r&&c!=e)++s;else{if(!r&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(r),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(r);s=1,r=i[c]}return{c:t.subarray(0,n),n:e}},Cs=function(i,e){for(var t=0,n=0;n<e.length;++n)t+=i[n]*e[n];return t},Zd=function(i,e,t){var n=t.length,r=Kd(e+2);i[r]=n&255,i[r+1]=n>>8,i[r+2]=i[r]^255,i[r+3]=i[r+1]^255;for(var s=0;s<n;++s)i[r+s+4]=t[s];return(r+4+n)*8},lh=function(i,e,t,n,r,s,o,c,h,d,f){Fi(e,f++,t),++r[256];for(var m=Yo(r,15),_=m.t,g=m.l,S=Yo(s,15),T=S.t,y=S.l,b=oh(_),L=b.c,U=b.n,I=oh(T),F=I.c,R=I.n,E=new Yn(19),D=0;D<L.length;++D)++E[L[D]&31];for(var D=0;D<F.length;++D)++E[F[D]&31];for(var G=Yo(E,7),N=G.t,q=G.l,Y=19;Y>4&&!N[sh[Y-1]];--Y);var ie=d+5<<3,B=Cs(r,Ir)+Cs(s,_o)+o,te=Cs(r,_)+Cs(s,T)+o+14+3*Y+Cs(E,N)+2*E[16]+3*E[17]+7*E[18];if(h>=0&&ie<=B&&ie<=te)return Zd(e,f,i.subarray(h,h+d));var le,re,Me,ue;if(Fi(e,f,1+(te<B)),f+=2,te<B){le=Ys(_,g,0),re=_,Me=Ys(T,y,0),ue=T;var pe=Ys(N,q,0);Fi(e,f,U-257),Fi(e,f+5,R-1),Fi(e,f+10,Y-4),f+=14;for(var D=0;D<Y;++D)Fi(e,f+3*D,N[sh[D]]);f+=3*Y;for(var ye=[L,F],Ye=0;Ye<2;++Ye)for(var it=ye[Ye],D=0;D<it.length;++D){var ee=it[D]&31;Fi(e,f,pe[ee]),f+=N[ee],ee>15&&(Fi(e,f,it[D]>>5&127),f+=it[D]>>12)}}else le=f1,re=Ir,Me=p1,ue=_o;for(var D=0;D<c;++D){var Se=n[D];if(Se>255){var ee=Se>>18&31;Rs(e,f,le[ee+257]),f+=re[ee+257],ee>7&&(Fi(e,f,Se>>23&31),f+=Fc[ee]);var Be=Se&31;Rs(e,f,Me[Be]),f+=ue[Be],Be>3&&(Rs(e,f,Se>>5&8191),f+=Uc[Be])}else Rs(e,f,le[Se]),f+=re[Se]}return Rs(e,f,le[256]),f+re[256]},_1=new Nc([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Jd=new On(0),g1=function(i,e,t,n,r,s){var o=s.z||i.length,c=new On(n+o+5*(1+Math.ceil(o/7e3))+r),h=c.subarray(n,c.length-r),d=s.l,f=(s.r||0)&7;if(e){f&&(h[0]=s.r>>3);for(var m=_1[e-1],_=m>>13,g=m&8191,S=(1<<t)-1,T=s.p||new Yn(32768),y=s.h||new Yn(S+1),b=Math.ceil(t/3),L=2*b,U=function(he){return(i[he]^i[he+1]<<b^i[he+2]<<L)&S},I=new Nc(25e3),F=new Yn(288),R=new Yn(32),E=0,D=0,G=s.i||0,N=0,q=s.w||0,Y=0;G+2<o;++G){var ie=U(G),B=G&32767,te=y[ie];if(T[B]=te,y[ie]=B,q<=G){var le=o-G;if((E>7e3||N>24576)&&(le>423||!d)){f=lh(i,h,0,I,F,R,D,N,Y,G-Y,f),N=E=D=0,Y=G;for(var re=0;re<286;++re)F[re]=0;for(var re=0;re<30;++re)R[re]=0}var Me=2,ue=0,pe=g,ye=B-te&32767;if(le>2&&ie==U(G-ye))for(var Ye=Math.min(_,le)-1,it=Math.min(32767,G),ee=Math.min(258,le);ye<=it&&--pe&&B!=te;){if(i[G+Me]==i[G+Me-ye]){for(var Se=0;Se<ee&&i[G+Se]==i[G+Se-ye];++Se);if(Se>Me){if(Me=Se,ue=ye,Se>Ye)break;for(var Be=Math.min(ye,Se-2),Je=0,re=0;re<Be;++re){var oe=G-ye+re&32767,Pe=T[oe],Ft=oe-Pe&32767;Ft>Je&&(Je=Ft,te=oe)}}}B=te,te=T[B],ye+=B-te&32767}if(ue){I[N++]=268435456|Dl[Me]<<18|ah[ue];var lt=Dl[Me]&31,ce=ah[ue]&31;D+=Fc[lt]+Uc[ce],++F[257+lt],++R[ce],q=G+Me,++E}else I[N++]=i[G],++F[i[G]]}}for(G=Math.max(G,q);G<o;++G)I[N++]=i[G],++F[i[G]];f=lh(i,h,d,I,F,R,D,N,Y,G-Y,f),d||(s.r=f&7|h[f/8|0]<<3,f-=7,s.h=y,s.p=T,s.i=G,s.w=q)}else{for(var G=s.w||0;G<o+d;G+=65535){var Ee=G+65535;Ee>=o&&(h[f/8|0]=d,Ee=o),f=Zd(h,f+1,i.subarray(G,Ee))}s.i=o}return $d(c,0,n+Kd(f)+r)},v1=(function(){for(var i=new Int32Array(256),e=0;e<256;++e){for(var t=e,n=9;--n;)t=(t&1&&-306674912)^t>>>1;i[e]=t}return i})(),y1=function(){var i=-1;return{p:function(e){for(var t=i,n=0;n<e.length;++n)t=v1[t&255^e[n]]^t>>>8;i=t},d:function(){return~i}}},b1=function(i,e,t,n,r){if(!r&&(r={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),o=new On(s.length+i.length);o.set(s),o.set(i,s.length),i=o,r.w=s.length}return g1(i,e.level==null?6:e.level,e.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(i.length)))*1.5):20:12+e.mem,t,n,r)},Qd=function(i,e){var t={};for(var n in i)t[n]=i[n];for(var n in e)t[n]=e[n];return t},Sn=function(i,e,t){for(;t;++e)i[e]=t,t>>>=8};function x1(i,e){return b1(i,e||{},0,0)}var ef=function(i,e,t,n){for(var r in i){var s=i[r],o=e+r,c=n;Array.isArray(s)&&(c=Qd(n,s[1]),s=s[0]),ArrayBuffer.isView(s)?t[o]=[s,c]:(t[o+="/"]=[new On(0),c],ef(s,o,t,n))}},ch=typeof TextEncoder<"u"&&new TextEncoder,S1=typeof TextDecoder<"u"&&new TextDecoder,M1=0;try{S1.decode(Jd,{stream:!0}),M1=1}catch{}function Ul(i,e){var t;if(ch)return ch.encode(i);for(var n=i.length,r=new On(i.length+(i.length>>1)),s=0,o=function(d){r[s++]=d},t=0;t<n;++t){if(s+5>r.length){var c=new On(s+8+(n-t<<1));c.set(r),r=c}var h=i.charCodeAt(t);h<128||e?o(h):h<2048?(o(192|h>>6),o(128|h&63)):h>55295&&h<57344?(h=65536+(h&1047552)|i.charCodeAt(++t)&1023,o(240|h>>18),o(128|h>>12&63),o(128|h>>6&63),o(128|h&63)):(o(224|h>>12),o(128|h>>6&63),o(128|h&63))}return $d(r,0,s)}var Ol=function(i){var e=0;if(i)for(var t in i){var n=i[t].length;n>65535&&Co(9),e+=n+4}return e},uh=function(i,e,t,n,r,s,o,c){var h=n.length,d=t.extra,f=c&&c.length,m=Ol(d);Sn(i,e,o!=null?33639248:67324752),e+=4,o!=null&&(i[e++]=20,i[e++]=t.os),i[e]=20,e+=2,i[e++]=t.flag<<1|(s<0&&8),i[e++]=r&&8,i[e++]=t.compression&255,i[e++]=t.compression>>8;var _=new Date(t.mtime==null?Date.now():t.mtime),g=_.getFullYear()-1980;if((g<0||g>119)&&Co(10),Sn(i,e,g<<25|_.getMonth()+1<<21|_.getDate()<<16|_.getHours()<<11|_.getMinutes()<<5|_.getSeconds()>>1),e+=4,s!=-1&&(Sn(i,e,t.crc),Sn(i,e+4,s<0?-s-2:s),Sn(i,e+8,t.size)),Sn(i,e+12,h),Sn(i,e+14,m),e+=16,o!=null&&(Sn(i,e,f),Sn(i,e+6,t.attrs),Sn(i,e+10,o),e+=14),i.set(n,e),e+=h,m)for(var S in d){var T=d[S],y=T.length;Sn(i,e,+S),Sn(i,e+2,y),i.set(T,e+4),e+=4+y}return f&&(i.set(c,e),e+=f),e},E1=function(i,e,t,n,r){Sn(i,e,101010256),Sn(i,e+8,t),Sn(i,e+10,t),Sn(i,e+12,n),Sn(i,e+16,r)};function w1(i,e){e||(e={});var t={},n=[];ef(i,"",t,e);var r=0,s=0;for(var o in t){var c=t[o],h=c[0],d=c[1],f=d.level==0?0:8,m=Ul(o),_=m.length,g=d.comment,S=g&&Ul(g),T=S&&S.length,y=Ol(d.extra);_>65535&&Co(11);var b=f?x1(h,d):h,L=b.length,U=y1();U.p(h),n.push(Qd(d,{size:h.length,crc:U.d(),c:b,f:m,m:S,u:_!=o.length||S&&g.length!=T,o:r,compression:f})),r+=30+_+y+L,s+=76+2*(_+y)+(T||0)+L}for(var I=new On(s+22),F=r,R=s-r,E=0;E<n.length;++E){var m=n[E];uh(I,m.o,m,m.f,m.u,m.c.length);var D=30+m.f.length+Ol(m.extra);I.set(m.c,m.o+D),uh(I,r,m,m.f,m.u,m.c.length,m.o,m.m),r+=16+D+(m.m?m.m.length:0)}return E1(I,r,n.length,R,F),I}const Oc="187",is={ROTATE:0,DOLLY:1,PAN:2},ns={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},T1=0,hh=1,A1=2,Ks=1,R1=2,Ws=3,cr=0,Wn=1,Vn=2,rs=0,$s=1,dh=2,fh=3,ph=4,C1=5,ts=100,P1=101,L1=102,I1=103,D1=104,N1=200,F1=201,U1=202,O1=203,tf=204,nf=205,k1=206,B1=207,z1=208,H1=209,G1=210,V1=211,W1=212,X1=213,j1=214,kl=0,Bl=1,zl=2,ea=3,Hl=4,Gl=5,Vl=6,Wl=7,rf=0,q1=1,Y1=2,ji=0,sf=1,af=2,of=3,kc=4,lf=5,cf=6,uf=7,mh="attached",K1="detached",hf=300,cs=301,ta=302,Ko=303,$o=304,us=1e3,Ei=1001,go=1002,dn=1003,df=1004,Xs=1005,Mn=1006,ao=1007,wi=1008,qn=1009,ff=1010,pf=1011,na=1012,Bc=1013,Ri=1014,ti=1015,Ci=1016,zc=1017,Hc=1018,hs=1020,mf=35902,_f=35899,gf=1021,vf=1022,ci=1023,ur=1026,or=1027,Gc=1028,Vc=1029,Dr=1030,Wc=1031,Xc=1033,oo=33776,lo=33777,co=33778,uo=33779,Xl=35840,jl=35841,ql=35842,Yl=35843,Kl=36196,$l=37492,Zl=37496,Jl=37488,Ql=37489,vo=37490,ec=37491,tc=37808,nc=37809,ic=37810,rc=37811,sc=37812,ac=37813,oc=37814,lc=37815,cc=37816,uc=37817,hc=37818,dc=37819,fc=37820,pc=37821,mc=36492,_c=36494,gc=36495,vc=36283,yc=36284,yo=36285,bc=36286,ia=2300,ra=2301,Zo=2302,_h=2303,gh=2400,vh=2401,yh=2402,$1=2500,Z1=0,yf=1,xc=2,J1=3200,Sc=0,Q1=1,ar="",hn="srgb",$n="srgb-linear",bo="linear",Xt="srgb",Jo=7680,ey=519,ty=512,ny=513,iy=514,bf=515,ry=516,sy=517,xf=518,Sf=519,Mf=35044,bh="300 es",ui=2e3,sa=2001;function ay(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function oy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ly(){const i=aa("canvas");return i.style.display="block",i}const xh={};function xo(...i){const e="THREE."+i.shift();console.log(e,...i)}function Ef(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ft(...i){i=Ef(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function xt(...i){i=Ef(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ss(...i){const e=i.join(" ");e in xh||(xh[e]=!0,ft(...i))}function cy(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const uy={[kl]:kl,[zl]:Vl,[Hl]:Hl,[ea]:Gl,[Bl]:Bl,[Vl]:zl,[Wl]:Wl,[Gl]:ea};class dr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Sh=1234567;const Zs=Math.PI/180,ds=180/Math.PI;function Pi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function Pt(i,e,t){return Math.max(e,Math.min(t,i))}function jc(i,e){return(i%e+e)%e}function hy(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function dy(i,e,t){return i!==e?(t-i)/(e-i):0}function Js(i,e,t){return(1-t)*i+t*e}function fy(i,e,t,n){return Js(i,e,1-Math.exp(-t*n))}function py(i,e=1){return e-Math.abs(jc(i,e*2)-e)}function my(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function _y(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function gy(i,e){return i+Math.floor(Math.random()*(e-i+1))}function vy(i,e){return i+Math.random()*(e-i)}function yy(i){return i*(.5-Math.random())}function by(i){i!==void 0&&(Sh=i);let e=Sh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xy(i){return i*Zs}function Sy(i){return i*ds}function My(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ey(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wy(i,e,t,n,r){const s=Math.cos,o=Math.sin,c=s(t/2),h=o(t/2),d=s((e+n)/2),f=o((e+n)/2),m=s((e-n)/2),_=o((e-n)/2),g=s((n-e)/2),S=o((n-e)/2);switch(r){case"XYX":i.set(c*f,h*m,h*_,c*d);break;case"YZY":i.set(h*_,c*f,h*m,c*d);break;case"ZXZ":i.set(h*m,h*_,c*f,c*d);break;case"XZX":i.set(c*f,h*S,h*g,c*d);break;case"YXY":i.set(h*g,c*f,h*S,c*d);break;case"ZYZ":i.set(h*S,h*g,c*f,c*d);break;default:ft("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Po(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qc(i,e){if(e.constructor===Float32Array)return i;const t=Po(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Yc(i,e){if(e.constructor===Float32Array)return i;const t=Po(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const So={DEG2RAD:Zs,RAD2DEG:ds,generateUUID:Pi,clamp:Pt,euclideanModulo:jc,mapLinear:hy,inverseLerp:dy,lerp:Js,damp:fy,pingpong:py,smoothstep:my,smootherstep:_y,randInt:gy,randFloat:vy,randFloatSpread:yy,seededRandom:by,degToRad:xy,radToDeg:Sy,isPowerOfTwo:My,ceilPowerOfTwo:Ey,floorPowerOfTwo:wf,setQuaternionFromProperEuler:wy,normalize:Yc,denormalize:qc},pu=class pu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};pu.prototype.isVector2=!0;let yt=pu;class zt{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,c){let h=n[r+0],d=n[r+1],f=n[r+2],m=n[r+3],_=s[o+0],g=s[o+1],S=s[o+2],T=s[o+3];if(m!==T||h!==_||d!==g||f!==S){let y=h*_+d*g+f*S+m*T;y<0&&(_=-_,g=-g,S=-S,T=-T,y=-y);let b=1-c;if(y<.9995){const L=Math.acos(y),U=Math.sin(L);b=Math.sin(b*L)/U,c=Math.sin(c*L)/U,h=h*b+_*c,d=d*b+g*c,f=f*b+S*c,m=m*b+T*c}else{h=h*b+_*c,d=d*b+g*c,f=f*b+S*c,m=m*b+T*c;const L=1/Math.sqrt(h*h+d*d+f*f+m*m);h*=L,d*=L,f*=L,m*=L}}e[t]=h,e[t+1]=d,e[t+2]=f,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,r,s,o){const c=n[r],h=n[r+1],d=n[r+2],f=n[r+3],m=s[o],_=s[o+1],g=s[o+2],S=s[o+3];return e[t]=c*S+f*m+h*g-d*_,e[t+1]=h*S+f*_+d*m-c*g,e[t+2]=d*S+f*g+c*_-h*m,e[t+3]=f*S-c*m-h*_-d*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,c=Math.cos,h=Math.sin,d=c(n/2),f=c(r/2),m=c(s/2),_=h(n/2),g=h(r/2),S=h(s/2);switch(o){case"XYZ":this._x=_*f*m+d*g*S,this._y=d*g*m-_*f*S,this._z=d*f*S+_*g*m,this._w=d*f*m-_*g*S;break;case"YXZ":this._x=_*f*m+d*g*S,this._y=d*g*m-_*f*S,this._z=d*f*S-_*g*m,this._w=d*f*m+_*g*S;break;case"ZXY":this._x=_*f*m-d*g*S,this._y=d*g*m+_*f*S,this._z=d*f*S+_*g*m,this._w=d*f*m-_*g*S;break;case"ZYX":this._x=_*f*m-d*g*S,this._y=d*g*m+_*f*S,this._z=d*f*S-_*g*m,this._w=d*f*m+_*g*S;break;case"YZX":this._x=_*f*m+d*g*S,this._y=d*g*m+_*f*S,this._z=d*f*S-_*g*m,this._w=d*f*m-_*g*S;break;case"XZY":this._x=_*f*m-d*g*S,this._y=d*g*m-_*f*S,this._z=d*f*S+_*g*m,this._w=d*f*m+_*g*S;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],c=t[5],h=t[9],d=t[2],f=t[6],m=t[10],_=n+c+m;if(_>0){const g=.5/Math.sqrt(_+1);this._w=.25/g,this._x=(f-h)*g,this._y=(s-d)*g,this._z=(o-r)*g}else if(n>c&&n>m){const g=2*Math.sqrt(1+n-c-m);this._w=(f-h)/g,this._x=.25*g,this._y=(r+o)/g,this._z=(s+d)/g}else if(c>m){const g=2*Math.sqrt(1+c-n-m);this._w=(s-d)/g,this._x=(r+o)/g,this._y=.25*g,this._z=(h+f)/g}else{const g=2*Math.sqrt(1+m-n-c);this._w=(o-r)/g,this._x=(s+d)/g,this._y=(h+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,c=t._x,h=t._y,d=t._z,f=t._w;return this._x=n*f+o*c+r*d-s*h,this._y=r*f+o*h+s*c-n*d,this._z=s*f+o*d+n*h-r*c,this._w=o*f-n*c-r*h-s*d,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,c=this.dot(e);c<0&&(n=-n,r=-r,s=-s,o=-o,c=-c);let h=1-t;if(c<.9995){const d=Math.acos(c),f=Math.sin(d);h=Math.sin(h*d)/f,t=Math.sin(t*d)/f,this._x=this._x*h+n*t,this._y=this._y*h+r*t,this._z=this._z*h+s*t,this._w=this._w*h+o*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+r*t,this._z=this._z*h+s*t,this._w=this._w*h+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const mu=class mu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,c=e.z,h=e.w,d=2*(o*r-c*n),f=2*(c*t-s*r),m=2*(s*n-o*t);return this.x=t+h*d+o*m-c*f,this.y=n+h*f+c*d-s*m,this.z=r+h*m+s*f-o*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,c=t.y,h=t.z;return this.x=r*h-s*c,this.y=s*o-n*h,this.z=n*c-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qo.copy(this).projectOnVector(e),this.sub(Qo)}reflect(e){return this.sub(Qo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};mu.prototype.isVector3=!0;let K=mu;const Qo=new K,Mh=new zt,_u=class _u{constructor(e,t,n,r,s,o,c,h,d){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,c,h,d)}set(e,t,n,r,s,o,c,h,d){const f=this.elements;return f[0]=e,f[1]=r,f[2]=c,f[3]=t,f[4]=s,f[5]=h,f[6]=n,f[7]=o,f[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],c=n[3],h=n[6],d=n[1],f=n[4],m=n[7],_=n[2],g=n[5],S=n[8],T=r[0],y=r[3],b=r[6],L=r[1],U=r[4],I=r[7],F=r[2],R=r[5],E=r[8];return s[0]=o*T+c*L+h*F,s[3]=o*y+c*U+h*R,s[6]=o*b+c*I+h*E,s[1]=d*T+f*L+m*F,s[4]=d*y+f*U+m*R,s[7]=d*b+f*I+m*E,s[2]=_*T+g*L+S*F,s[5]=_*y+g*U+S*R,s[8]=_*b+g*I+S*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],h=e[6],d=e[7],f=e[8];return t*o*f-t*c*d-n*s*f+n*c*h+r*s*d-r*o*h}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],h=e[6],d=e[7],f=e[8],m=f*o-c*d,_=c*h-f*s,g=d*s-o*h,S=t*m+n*_+r*g;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/S;return e[0]=m*T,e[1]=(r*d-f*n)*T,e[2]=(c*n-r*o)*T,e[3]=_*T,e[4]=(f*t-r*h)*T,e[5]=(r*s-c*t)*T,e[6]=g*T,e[7]=(n*h-d*t)*T,e[8]=(o*t-n*s)*T,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,c){const h=Math.cos(s),d=Math.sin(s);return this.set(n*h,n*d,-n*(h*o+d*c)+o+e,-r*d,r*h,-r*(-d*o+h*c)+c+t,0,0,1),this}scale(e,t){return ss("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(el.makeScale(e,t)),this}rotate(e){return ss("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(el.makeRotation(-e)),this}translate(e,t){return ss("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(el.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};_u.prototype.isMatrix3=!0;let Mt=_u;const el=new Mt,Eh=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wh=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ty(){const i={enabled:!0,workingColorSpace:$n,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Xt&&(r.r=qi(r.r),r.g=qi(r.g),r.b=qi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Xt&&(r.r=as(r.r),r.g=as(r.g),r.b=as(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ar?bo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$n]:{primaries:e,whitePoint:n,transfer:bo,toXYZ:Eh,fromXYZ:wh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:Xt,toXYZ:Eh,fromXYZ:wh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}const Nt=Ty();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function as(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let zr;class Ay{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zr===void 0&&(zr=aa("canvas")),zr.width=e.width,zr.height=e.height;const r=zr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=zr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=aa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=qi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qi(t[n]/255)*255):t[n]=qi(t[n]);return{data:t,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ry=0;class Kc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ry++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,c=r.length;o<c;o++)r[o].isDataTexture?s.push(tl(r[o].image)):s.push(tl(r[o]))}else s=tl(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function tl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ay.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}let Cy=0;const nl=new K;class vn extends dr{constructor(e=vn.DEFAULT_IMAGE,t=vn.DEFAULT_MAPPING,n=Ei,r=Ei,s=Mn,o=wi,c=ci,h=qn,d=vn.DEFAULT_ANISOTROPY,f=ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cy++}),this.uuid=Pi(),this.name="",this.source=new Kc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=d,this.format=c,this.internalFormat=null,this.type=h,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nl).x}get height(){return this.source.getSize(nl).y}get depth(){return this.source.getSize(nl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ft(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case us:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case us:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=hf;vn.DEFAULT_ANISOTROPY=1;const gu=class gu{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const h=e.elements,d=h[0],f=h[4],m=h[8],_=h[1],g=h[5],S=h[9],T=h[2],y=h[6],b=h[10];if(Math.abs(f-_)<.01&&Math.abs(m-T)<.01&&Math.abs(S-y)<.01){if(Math.abs(f+_)<.1&&Math.abs(m+T)<.1&&Math.abs(S+y)<.1&&Math.abs(d+g+b-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const U=(d+1)/2,I=(g+1)/2,F=(b+1)/2,R=(f+_)/4,E=(m+T)/4,D=(S+y)/4;return U>I&&U>F?U<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(U),r=R/n,s=E/n):I>F?I<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(I),n=R/r,s=D/r):F<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(F),n=E/s,r=D/s),this.set(n,r,s,t),this}let L=Math.sqrt((y-S)*(y-S)+(m-T)*(m-T)+(_-f)*(_-f));return Math.abs(L)<.001&&(L=1),this.x=(y-S)/L,this.y=(m-T)/L,this.z=(_-f)/L,this.w=Math.acos((d+g+b-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gu.prototype.isVector4=!0;let Kt=gu;class Py extends dr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];const r=n.count;for(let s=0;s<r;s++)this.textures[s]=new vn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Kc(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends Py{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Tf extends vn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ly extends vn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ro=class Ro{constructor(e,t,n,r,s,o,c,h,d,f,m,_,g,S,T,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,c,h,d,f,m,_,g,S,T,y)}set(e,t,n,r,s,o,c,h,d,f,m,_,g,S,T,y){const b=this.elements;return b[0]=e,b[4]=t,b[8]=n,b[12]=r,b[1]=s,b[5]=o,b[9]=c,b[13]=h,b[2]=d,b[6]=f,b[10]=m,b[14]=_,b[3]=g,b[7]=S,b[11]=T,b[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ro().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/Hr.setFromMatrixColumn(e,0).length(),s=1/Hr.setFromMatrixColumn(e,1).length(),o=1/Hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),c=Math.sin(n),h=Math.cos(r),d=Math.sin(r),f=Math.cos(s),m=Math.sin(s);if(e.order==="XYZ"){const _=o*f,g=o*m,S=c*f,T=c*m;t[0]=h*f,t[4]=-h*m,t[8]=d,t[1]=g+S*d,t[5]=_-T*d,t[9]=-c*h,t[2]=T-_*d,t[6]=S+g*d,t[10]=o*h}else if(e.order==="YXZ"){const _=h*f,g=h*m,S=d*f,T=d*m;t[0]=_+T*c,t[4]=S*c-g,t[8]=o*d,t[1]=o*m,t[5]=o*f,t[9]=-c,t[2]=g*c-S,t[6]=T+_*c,t[10]=o*h}else if(e.order==="ZXY"){const _=h*f,g=h*m,S=d*f,T=d*m;t[0]=_-T*c,t[4]=-o*m,t[8]=S+g*c,t[1]=g+S*c,t[5]=o*f,t[9]=T-_*c,t[2]=-o*d,t[6]=c,t[10]=o*h}else if(e.order==="ZYX"){const _=o*f,g=o*m,S=c*f,T=c*m;t[0]=h*f,t[4]=S*d-g,t[8]=_*d+T,t[1]=h*m,t[5]=T*d+_,t[9]=g*d-S,t[2]=-d,t[6]=c*h,t[10]=o*h}else if(e.order==="YZX"){const _=o*h,g=o*d,S=c*h,T=c*d;t[0]=h*f,t[4]=T-_*m,t[8]=S*m+g,t[1]=m,t[5]=o*f,t[9]=-c*f,t[2]=-d*f,t[6]=g*m+S,t[10]=_-T*m}else if(e.order==="XZY"){const _=o*h,g=o*d,S=c*h,T=c*d;t[0]=h*f,t[4]=-m,t[8]=d*f,t[1]=_*m+T,t[5]=o*f,t[9]=g*m-S,t[2]=S*m-g,t[6]=c*f,t[10]=T*m+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Iy,e,Dy)}lookAt(e,t,n){const r=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Zi.crossVectors(n,Xn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Zi.crossVectors(n,Xn)),Zi.normalize(),Ra.crossVectors(Xn,Zi),r[0]=Zi.x,r[4]=Ra.x,r[8]=Xn.x,r[1]=Zi.y,r[5]=Ra.y,r[9]=Xn.y,r[2]=Zi.z,r[6]=Ra.z,r[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],c=n[4],h=n[8],d=n[12],f=n[1],m=n[5],_=n[9],g=n[13],S=n[2],T=n[6],y=n[10],b=n[14],L=n[3],U=n[7],I=n[11],F=n[15],R=r[0],E=r[4],D=r[8],G=r[12],N=r[1],q=r[5],Y=r[9],ie=r[13],B=r[2],te=r[6],le=r[10],re=r[14],Me=r[3],ue=r[7],pe=r[11],ye=r[15];return s[0]=o*R+c*N+h*B+d*Me,s[4]=o*E+c*q+h*te+d*ue,s[8]=o*D+c*Y+h*le+d*pe,s[12]=o*G+c*ie+h*re+d*ye,s[1]=f*R+m*N+_*B+g*Me,s[5]=f*E+m*q+_*te+g*ue,s[9]=f*D+m*Y+_*le+g*pe,s[13]=f*G+m*ie+_*re+g*ye,s[2]=S*R+T*N+y*B+b*Me,s[6]=S*E+T*q+y*te+b*ue,s[10]=S*D+T*Y+y*le+b*pe,s[14]=S*G+T*ie+y*re+b*ye,s[3]=L*R+U*N+I*B+F*Me,s[7]=L*E+U*q+I*te+F*ue,s[11]=L*D+U*Y+I*le+F*pe,s[15]=L*G+U*ie+I*re+F*ye,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],c=e[5],h=e[9],d=e[13],f=e[2],m=e[6],_=e[10],g=e[14],S=e[3],T=e[7],y=e[11],b=e[15],L=h*g-d*_,U=c*g-d*m,I=c*_-h*m,F=o*g-d*f,R=o*_-h*f,E=o*m-c*f;return t*(T*L-y*U+b*I)-n*(S*L-y*F+b*R)+r*(S*U-T*F+b*E)-s*(S*I-T*R+y*E)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],c=e[9],h=e[2],d=e[6],f=e[10];return t*(o*f-c*d)-n*(s*f-c*h)+r*(s*d-o*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],h=e[6],d=e[7],f=e[8],m=e[9],_=e[10],g=e[11],S=e[12],T=e[13],y=e[14],b=e[15],L=t*c-n*o,U=t*h-r*o,I=t*d-s*o,F=n*h-r*c,R=n*d-s*c,E=r*d-s*h,D=f*T-m*S,G=f*y-_*S,N=f*b-g*S,q=m*y-_*T,Y=m*b-g*T,ie=_*b-g*y,B=L*ie-U*Y+I*q+F*N-R*G+E*D;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const te=1/B;return e[0]=(c*ie-h*Y+d*q)*te,e[1]=(r*Y-n*ie-s*q)*te,e[2]=(T*E-y*R+b*F)*te,e[3]=(_*R-m*E-g*F)*te,e[4]=(h*N-o*ie-d*G)*te,e[5]=(t*ie-r*N+s*G)*te,e[6]=(y*I-S*E-b*U)*te,e[7]=(f*E-_*I+g*U)*te,e[8]=(o*Y-c*N+d*D)*te,e[9]=(n*N-t*Y-s*D)*te,e[10]=(S*R-T*I+b*L)*te,e[11]=(m*I-f*R-g*L)*te,e[12]=(c*G-o*q-h*D)*te,e[13]=(t*q-n*G+r*D)*te,e[14]=(T*U-S*F-y*L)*te,e[15]=(f*F-m*U+_*L)*te,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,c=e.y,h=e.z,d=s*o,f=s*c;return this.set(d*o+n,d*c-r*h,d*h+r*c,0,d*c+r*h,f*c+n,f*h-r*o,0,d*h-r*c,f*h+r*o,s*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,c=t._z,h=t._w,d=s+s,f=o+o,m=c+c,_=s*d,g=s*f,S=s*m,T=o*f,y=o*m,b=c*m,L=h*d,U=h*f,I=h*m,F=n.x,R=n.y,E=n.z;return r[0]=(1-(T+b))*F,r[1]=(g+I)*F,r[2]=(S-U)*F,r[3]=0,r[4]=(g-I)*R,r[5]=(1-(_+b))*R,r[6]=(y+L)*R,r[7]=0,r[8]=(S+U)*E,r[9]=(y-L)*E,r[10]=(1-(_+T))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=Hr.set(r[0],r[1],r[2]).length();const c=Hr.set(r[4],r[5],r[6]).length(),h=Hr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),si.copy(this);const d=1/o,f=1/c,m=1/h;return si.elements[0]*=d,si.elements[1]*=d,si.elements[2]*=d,si.elements[4]*=f,si.elements[5]*=f,si.elements[6]*=f,si.elements[8]*=m,si.elements[9]*=m,si.elements[10]*=m,t.setFromRotationMatrix(si),n.x=o,n.y=c,n.z=h,this}makePerspective(e,t,n,r,s,o,c=ui,h=!1){const d=this.elements,f=2*s/(t-e),m=2*s/(n-r),_=(t+e)/(t-e),g=(n+r)/(n-r);let S,T;if(h)S=s/(o-s),T=o*s/(o-s);else if(c===ui)S=-(o+s)/(o-s),T=-2*o*s/(o-s);else if(c===sa)S=-o/(o-s),T=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return d[0]=f,d[4]=0,d[8]=_,d[12]=0,d[1]=0,d[5]=m,d[9]=g,d[13]=0,d[2]=0,d[6]=0,d[10]=S,d[14]=T,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,n,r,s,o,c=ui,h=!1){const d=this.elements,f=2/(t-e),m=2/(n-r),_=-(t+e)/(t-e),g=-(n+r)/(n-r);let S,T;if(h)S=1/(o-s),T=o/(o-s);else if(c===ui)S=-2/(o-s),T=-(o+s)/(o-s);else if(c===sa)S=-1/(o-s),T=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return d[0]=f,d[4]=0,d[8]=0,d[12]=_,d[1]=0,d[5]=m,d[9]=0,d[13]=g,d[2]=0,d[6]=0,d[10]=S,d[14]=T,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ro.prototype.isMatrix4=!0;let St=Ro;const Hr=new K,si=new St,Iy=new K(0,0,0),Dy=new K(1,1,1),Zi=new K,Ra=new K,Xn=new K,Th=new St,Ah=new zt;class hr{constructor(e=0,t=0,n=0,r=hr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],c=r[8],h=r[1],d=r[5],f=r[9],m=r[2],_=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin(Pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(_,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(c,g),this._z=Math.atan2(h,d)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-o,d)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-Pt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(_,g),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-o,d));break;case"YZX":this._z=Math.asin(Pt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-f,d),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(c,g));break;case"XZY":this._z=Math.asin(-Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(_,d),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-f,g),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Th.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Th,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ah.setFromEuler(this),this.setFromQuaternion(Ah,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hr.DEFAULT_ORDER="XYZ";class Af{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ny=0;const Rh=new K,Gr=new zt,Ui=new St,Ca=new K,Ps=new K,Fy=new K,Uy=new zt,Ch=new K(1,0,0),Ph=new K(0,1,0),Lh=new K(0,0,1),Ih={type:"added"},Oy={type:"removed"},Vr={type:"childadded",child:null},il={type:"childremoved",child:null};class Qt extends dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ny++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qt.DEFAULT_UP.clone();const e=new K,t=new hr,n=new zt,r=new K(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new St},normalMatrix:{value:new Mt}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=Qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Af,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.multiply(Gr),this}rotateOnWorldAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.premultiply(Gr),this}rotateX(e){return this.rotateOnAxis(Ch,e)}rotateY(e){return this.rotateOnAxis(Ph,e)}rotateZ(e){return this.rotateOnAxis(Lh,e)}translateOnAxis(e,t){return Rh.copy(e).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ch,e)}translateY(e){return this.translateOnAxis(Ph,e)}translateZ(e){return this.translateOnAxis(Lh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ca.copy(e):Ca.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(Ps,Ca,this.up):Ui.lookAt(Ca,Ps,this.up),this.quaternion.setFromRotationMatrix(Ui),r&&(Ui.extractRotation(r.matrixWorld),Gr.setFromRotationMatrix(Ui),this.quaternion.premultiply(Gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ih),Vr.child=e,this.dispatchEvent(Vr),Vr.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Oy),il.child=e,this.dispatchEvent(il),il.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ih),Vr.child=e,this.dispatchEvent(Vr),Vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,e,Fy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,Uy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(c,h){return c[h.uuid]===void 0&&(c[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const h=c.shapes;if(Array.isArray(h))for(let d=0,f=h.length;d<f;d++){const m=h[d];s(e.shapes,m)}else s(e.shapes,h)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let h=0,d=this.material.length;h<d;h++)c.push(s(e.materials,this.material[h]));r.material=c}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){const h=this.animations[c];r.animations.push(s(e.animations,h))}}if(t){const c=o(e.geometries),h=o(e.materials),d=o(e.textures),f=o(e.images),m=o(e.shapes),_=o(e.skeletons),g=o(e.animations),S=o(e.nodes);c.length>0&&(n.geometries=c),h.length>0&&(n.materials=h),d.length>0&&(n.textures=d),f.length>0&&(n.images=f),m.length>0&&(n.shapes=m),_.length>0&&(n.skeletons=_),g.length>0&&(n.animations=g),S.length>0&&(n.nodes=S)}return n.object=r,n;function o(c){const h=[];for(const d in c){const f=c[d];delete f.metadata,h.push(f)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Qt.DEFAULT_UP=new K(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class hi extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ky={type:"move"};class rl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const c=this._targetRay,h=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){o=!0;for(const T of e.hand.values()){const y=t.getJointPose(T,n),b=this._getHandJoint(d,T);y!==null&&(b.matrix.fromArray(y.transform.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale),b.matrixWorldNeedsUpdate=!0,b.jointRadius=y.radius),b.visible=y!==null}const f=d.joints["index-finger-tip"],m=d.joints["thumb-tip"],_=f.position.distanceTo(m.position),g=.02,S=.005;d.inputState.pinching&&_>g+S?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&_<=g-S&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(ky)))}return c!==null&&(c.visible=r!==null),h!==null&&(h.visible=s!==null),d!==null&&(d.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new hi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Pa={h:0,s:0,l:0};function sl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class vt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Nt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Nt.workingColorSpace){if(e=jc(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=sl(o,s,e+1/3),this.g=sl(o,s,e),this.b=sl(o,s,e-1/3)}return Nt.colorSpaceToWorking(this,r),this}setStyle(e,t=hn){function n(s){s!==void 0&&parseFloat(s)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],c=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ft("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){const n=Rf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return Nt.workingToColorSpace(An.copy(this),e),Math.round(Pt(An.r*255,0,255))*65536+Math.round(Pt(An.g*255,0,255))*256+Math.round(Pt(An.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(An.copy(this),t);const n=An.r,r=An.g,s=An.b,o=Math.max(n,r,s),c=Math.min(n,r,s);let h,d;const f=(c+o)/2;if(c===o)h=0,d=0;else{const m=o-c;switch(d=f<=.5?m/(o+c):m/(2-o-c),o){case n:h=(r-s)/m+(r<s?6:0);break;case r:h=(s-n)/m+2;break;case s:h=(n-r)/m+4;break}h/=6}return e.h=h,e.s=d,e.l=f,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=hn){Nt.workingToColorSpace(An.copy(this),e);const t=An.r,n=An.g,r=An.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(Pa);const n=Js(Ji.h,Pa.h,t),r=Js(Ji.s,Pa.s,t),s=Js(Ji.l,Pa.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new vt;vt.NAMES=Rf;class By extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hr,this.environmentIntensity=1,this.environmentRotation=new hr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ai=new K,Oi=new K,al=new K,ki=new K,Wr=new K,Xr=new K,Dh=new K,ol=new K,ll=new K,cl=new K,ul=new Kt,hl=new Kt,dl=new Kt;class li{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ai.subVectors(e,t),r.cross(ai);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ai.subVectors(r,t),Oi.subVectors(n,t),al.subVectors(e,t);const o=ai.dot(ai),c=ai.dot(Oi),h=ai.dot(al),d=Oi.dot(Oi),f=Oi.dot(al),m=o*d-c*c;if(m===0)return s.set(0,0,0),null;const _=1/m,g=(d*h-c*f)*_,S=(o*f-c*h)*_;return s.set(1-g-S,S,g)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,n,r,s,o,c,h){return this.getBarycoord(e,t,n,r,ki)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,ki.x),h.addScaledVector(o,ki.y),h.addScaledVector(c,ki.z),h)}static getInterpolatedAttribute(e,t,n,r,s,o){return ul.setScalar(0),hl.setScalar(0),dl.setScalar(0),ul.fromBufferAttribute(e,t),hl.fromBufferAttribute(e,n),dl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ul,s.x),o.addScaledVector(hl,s.y),o.addScaledVector(dl,s.z),o}static isFrontFacing(e,t,n,r){return ai.subVectors(n,t),Oi.subVectors(e,t),ai.cross(Oi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),ai.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return li.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return li.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,c;Wr.subVectors(r,n),Xr.subVectors(s,n),ol.subVectors(e,n);const h=Wr.dot(ol),d=Xr.dot(ol);if(h<=0&&d<=0)return t.copy(n);ll.subVectors(e,r);const f=Wr.dot(ll),m=Xr.dot(ll);if(f>=0&&m<=f)return t.copy(r);const _=h*m-f*d;if(_<=0&&h>=0&&f<=0&&h-f>0)return o=h/(h-f),t.copy(n).addScaledVector(Wr,o);cl.subVectors(e,s);const g=Wr.dot(cl),S=Xr.dot(cl);if(S>=0&&g<=S)return t.copy(s);const T=g*d-h*S;if(T<=0&&d>=0&&S<=0)return c=d/(d-S),t.copy(n).addScaledVector(Xr,c);const y=f*S-g*m;if(y<=0&&m-f>=0&&g-S>=0)return Dh.subVectors(s,r),c=(m-f)/(m-f+(g-S)),t.copy(r).addScaledVector(Dh,c);const b=1/(y+T+_);return o=T*b,c=_*b,t.copy(n).addScaledVector(Wr,o).addScaledVector(Xr,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Li{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,c=s.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,oi):oi.fromBufferAttribute(s,o),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),La.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),La.copy(n.boundingBox)),La.applyMatrix4(e.matrixWorld),this.union(La)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ls),Ia.subVectors(this.max,Ls),jr.subVectors(e.a,Ls),qr.subVectors(e.b,Ls),Yr.subVectors(e.c,Ls),Qi.subVectors(qr,jr),er.subVectors(Yr,qr),Mr.subVectors(jr,Yr);let t=[0,-Qi.z,Qi.y,0,-er.z,er.y,0,-Mr.z,Mr.y,Qi.z,0,-Qi.x,er.z,0,-er.x,Mr.z,0,-Mr.x,-Qi.y,Qi.x,0,-er.y,er.x,0,-Mr.y,Mr.x,0];return!fl(t,jr,qr,Yr,Ia)||(t=[1,0,0,0,1,0,0,0,1],!fl(t,jr,qr,Yr,Ia))?!1:(Da.crossVectors(Qi,er),t=[Da.x,Da.y,Da.z],fl(t,jr,qr,Yr,Ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Bi=[new K,new K,new K,new K,new K,new K,new K,new K],oi=new K,La=new Li,jr=new K,qr=new K,Yr=new K,Qi=new K,er=new K,Mr=new K,Ls=new K,Ia=new K,Da=new K,Er=new K;function fl(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Er.fromArray(i,s);const c=r.x*Math.abs(Er.x)+r.y*Math.abs(Er.y)+r.z*Math.abs(Er.z),h=e.dot(Er),d=t.dot(Er),f=n.dot(Er);if(Math.max(-Math.max(h,d,f),Math.min(h,d,f))>c)return!1}return!0}const on=new K,Na=new yt;let zy=0;class ni extends dr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mf,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=e!==void 0?Po(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Na.fromBufferAttribute(this,t),Na.applyMatrix3(e),this.setXY(t,Na.x,Na.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yc(e,this.array)}}class Cf extends ni{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Pf extends ni{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class rn extends ni{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Hy=new Li,Is=new K,pl=new K;class Ii{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Hy.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Is.subVectors(e,this.center);const t=Is.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Is,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Is.copy(e.center).add(pl)),this.expandByPoint(Is.copy(e.center).sub(pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Gy=0;const Jn=new St,ml=new Qt,Kr=new K,jn=new Li,Ds=new Li,gn=new K;class kn extends dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gy++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ay(e)?Pf:Cf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Mt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return ml.lookAt(e),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rn(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];jn.setFromBufferAttribute(s),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){const n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const c=t[s];Ds.setFromBufferAttribute(c),this.morphTargetsRelative?(gn.addVectors(jn.min,Ds.min),jn.expandByPoint(gn),gn.addVectors(jn.max,Ds.max),jn.expandByPoint(gn)):(jn.expandByPoint(Ds.min),jn.expandByPoint(Ds.max))}jn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)gn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(gn));if(t)for(let s=0,o=t.length;s<o;s++){const c=t[s],h=this.morphTargetsRelative;for(let d=0,f=c.count;d<f;d++)gn.fromBufferAttribute(c,d),h&&(Kr.fromBufferAttribute(e,d),gn.add(Kr)),r=Math.max(r,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ni(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const c=[],h=[],d=new Uint8Array(n.count);for(let G=0;G<n.count;G++)c[G]=new K,h[G]=new K;const f=new K,m=new K,_=new K,g=new yt,S=new yt,T=new yt,y=new K,b=new K;function L(G,N,q){d[G]=d[N]=d[q]=1,f.fromBufferAttribute(n,G),m.fromBufferAttribute(n,N),_.fromBufferAttribute(n,q),g.fromBufferAttribute(s,G),S.fromBufferAttribute(s,N),T.fromBufferAttribute(s,q),m.sub(f),_.sub(f),S.sub(g),T.sub(g);const Y=1/(S.x*T.y-T.x*S.y);isFinite(Y)&&(y.copy(m).multiplyScalar(T.y).addScaledVector(_,-S.y).multiplyScalar(Y),b.copy(_).multiplyScalar(S.x).addScaledVector(m,-T.x).multiplyScalar(Y),c[G].add(y),c[N].add(y),c[q].add(y),h[G].add(b),h[N].add(b),h[q].add(b))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let G=0,N=U.length;G<N;++G){const q=U[G],Y=q.start,ie=q.count;for(let B=Y,te=Y+ie;B<te;B+=3)L(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const I=new K,F=new K,R=new K,E=new K;function D(G){R.fromBufferAttribute(r,G),E.copy(R);const N=c[G];I.copy(N),I.sub(R.multiplyScalar(R.dot(N))).normalize(),F.crossVectors(E,N);const Y=F.dot(h[G])<0?-1:1;o.setXYZW(G,I.x,I.y,I.z,Y)}for(let G=0,N=n.count;G<N;++G)d[G]&&D(G);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ni(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let _=0,g=n.count;_<g;_++)n.setXYZ(_,0,0,0);const r=new K,s=new K,o=new K,c=new K,h=new K,d=new K,f=new K,m=new K;if(e)for(let _=0,g=e.count;_<g;_+=3){const S=e.getX(_+0),T=e.getX(_+1),y=e.getX(_+2);r.fromBufferAttribute(t,S),s.fromBufferAttribute(t,T),o.fromBufferAttribute(t,y),f.subVectors(o,s),m.subVectors(r,s),f.cross(m),c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,T),d.fromBufferAttribute(n,y),c.add(f),h.add(f),d.add(f),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(T,h.x,h.y,h.z),n.setXYZ(y,d.x,d.y,d.z)}else for(let _=0,g=t.count;_<g;_+=3)r.fromBufferAttribute(t,_+0),s.fromBufferAttribute(t,_+1),o.fromBufferAttribute(t,_+2),f.subVectors(o,s),m.subVectors(r,s),f.cross(m),n.setXYZ(_+0,f.x,f.y,f.z),n.setXYZ(_+1,f.x,f.y,f.z),n.setXYZ(_+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(c,h){const d=c.array,f=c.itemSize,m=c.normalized,_=new d.constructor(h.length*f);let g=0,S=0;for(let T=0,y=h.length;T<y;T++){c.isInterleavedBufferAttribute?g=h[T]*c.data.stride+c.offset:g=h[T]*f;for(let b=0;b<f;b++)_[S++]=d[g++]}return new ni(_,f,m)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new kn,n=this.index.array,r=this.attributes;for(const c in r){const h=r[c],d=e(h,n);t.setAttribute(c,d)}const s=this.morphAttributes;for(const c in s){const h=[],d=s[c];for(let f=0,m=d.length;f<m;f++){const _=d[f],g=e(_,n);h.push(g)}t.morphAttributes[c]=h}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const h=this.parameters;for(const d in h)h[d]!==void 0&&(e[d]=h[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const h in n){const d=n[h];e.data.attributes[h]=d.toJSON(e.data)}const r={};let s=!1;for(const h in this.morphAttributes){const d=this.morphAttributes[h],f=[];for(let m=0,_=d.length;m<_;m++){const g=d[m];f.push(g.toJSON(e.data))}f.length>0&&(r[h]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const d in r){const f=r[d];this.setAttribute(d,f.clone(t))}const s=e.morphAttributes;for(const d in s){const f=[],m=s[d];for(let _=0,g=m.length;_<g;_++)f.push(m[_].clone(t));this.morphAttributes[d]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let d=0,f=o.length;d<f;d++){const m=o[d];this.addGroup(m.start,m.count,m.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vy{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Mf,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Nh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Nh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Nh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Pi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Ln=new K;class $c{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?Po(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){xo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new ni(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new $c(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qc(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yc(e,this.data.array)}}const _l=new K,Wy=new K,Xy=new Mt;class Vi{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=_l.subVectors(n,t).cross(Wy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(_l),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Xy.getNormalMatrix(e),r=this.coplanarPoint(_l).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let jy=0;class Ai extends dr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jy++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=$s,this.side=cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tf,this.blendDst=nf,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=ea,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ey,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jo,this.stencilZFail=Jo,this.stencilZPass=Jo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ft(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const c in s){const h=s[c];delete h.metadata,o.push(h)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new vt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Vi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new yt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const zi=new K,gl=new K,Fa=new K,Ua=new K;class ha{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){gl.copy(e).add(t).multiplyScalar(.5),Fa.copy(t).sub(e).normalize(),Ua.copy(this.origin).sub(gl);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Fa),c=Ua.dot(this.direction),h=-Ua.dot(Fa),d=Ua.lengthSq(),f=Math.abs(1-o*o);let m,_,g,S;if(f>0)if(m=o*h-c,_=o*c-h,S=s*f,m>=0)if(_>=-S)if(_<=S){const T=1/f;m*=T,_*=T,g=m*(m+o*_+2*c)+_*(o*m+_+2*h)+d}else _=s,m=Math.max(0,-(o*_+c)),g=-m*m+_*(_+2*h)+d;else _=-s,m=Math.max(0,-(o*_+c)),g=-m*m+_*(_+2*h)+d;else _<=-S?(m=Math.max(0,-(-o*s+c)),_=m>0?-s:Math.min(Math.max(-s,-h),s),g=-m*m+_*(_+2*h)+d):_<=S?(m=0,_=Math.min(Math.max(-s,-h),s),g=_*(_+2*h)+d):(m=Math.max(0,-(o*s+c)),_=m>0?s:Math.min(Math.max(-s,-h),s),g=-m*m+_*(_+2*h)+d);else _=o>0?-s:s,m=Math.max(0,-(o*_+c)),g=-m*m+_*(_+2*h)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(gl).addScaledVector(Fa,_),g}intersectSphere(e,t){if(e.radius<0)return null;zi.subVectors(e.center,this.origin);const n=zi.dot(this.direction),r=zi.dot(zi)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),c=n-o,h=n+o;return h<0?null:c<0?this.at(h,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,c,h;const d=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,_=this.origin;return d>=0?(n=(e.min.x-_.x)*d,r=(e.max.x-_.x)*d):(n=(e.max.x-_.x)*d,r=(e.min.x-_.x)*d),f>=0?(s=(e.min.y-_.y)*f,o=(e.max.y-_.y)*f):(s=(e.max.y-_.y)*f,o=(e.min.y-_.y)*f),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),m>=0?(c=(e.min.z-_.z)*m,h=(e.max.z-_.z)*m):(c=(e.max.z-_.z)*m,h=(e.min.z-_.z)*m),n>h||c>r)||((c>n||n!==n)&&(n=c),(h<r||r!==r)&&(r=h),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,n,r,s){const o=this.origin,c=this.direction,h=c.x,d=c.y,f=c.z,m=e.x-o.x,_=e.y-o.y,g=e.z-o.z,S=t.x-o.x,T=t.y-o.y,y=t.z-o.z,b=n.x-o.x,L=n.y-o.y,U=n.z-o.z,I=Math.abs(h),F=Math.abs(d),R=Math.abs(f);let E,D,G,N,q,Y,ie,B,te,le,re,Me;if(I>=F&&I>=R?(G=h,Y=m,te=S,Me=b,h>=0?(E=d,D=f,N=_,q=g,ie=T,B=y,le=L,re=U):(E=f,D=d,N=g,q=_,ie=y,B=T,le=U,re=L)):F>=R?(G=d,Y=_,te=T,Me=L,d>=0?(E=f,D=h,N=g,q=m,ie=y,B=S,le=U,re=b):(E=h,D=f,N=m,q=g,ie=S,B=y,le=b,re=U)):(G=f,Y=g,te=y,Me=U,f>=0?(E=h,D=d,N=m,q=_,ie=S,B=T,le=b,re=L):(E=d,D=h,N=_,q=m,ie=T,B=S,le=L,re=b)),G===0)return null;const ue=E/G,pe=D/G,ye=1/G,Ye=N-ue*Y,it=q-pe*Y,ee=ie-ue*te,Se=B-pe*te,Be=le-ue*Me,Je=re-pe*Me,oe=Be*Se-Je*ee,Pe=Ye*Je-it*Be,Ft=ee*it-Se*Ye;if(r){if(oe<0||Pe<0||Ft<0)return null}else if((oe<0||Pe<0||Ft<0)&&(oe>0||Pe>0||Ft>0))return null;const lt=oe+Pe+Ft;if(lt===0)return null;const ce=ye*(oe*Y+Pe*te+Ft*Me);return(lt>0?ce<0:ce>0)?null:this.at(ce/lt,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class lr extends Ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.combine=rf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Fh=new St,wr=new ha,Oa=new Ii,Uh=new K,ka=new K,Ba=new K,za=new K,vl=new K,Ha=new K,Oh=new K,Ga=new K;class Zn extends Qt{constructor(e=new kn,t=new lr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const c=this.morphTargetInfluences;if(s&&c){Ha.set(0,0,0);for(let h=0,d=s.length;h<d;h++){const f=c[h],m=s[h];f!==0&&(vl.fromBufferAttribute(m,e),o?Ha.addScaledVector(vl,f):Ha.addScaledVector(vl.sub(t),f))}t.add(Ha)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),wr.copy(e.ray).recast(e.near),!(Oa.containsPoint(wr.origin)===!1&&(wr.intersectSphere(Oa,Uh)===null||wr.origin.distanceToSquared(Uh)>(e.far-e.near)**2))&&(Fh.copy(s).invert(),wr.copy(e.ray).applyMatrix4(Fh),!(n.boundingBox!==null&&wr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,wr)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,c=s.index,h=s.attributes.position,d=s.attributes.uv,f=s.attributes.uv1,m=s.attributes.normal,_=s.groups,g=s.drawRange;if(c!==null)if(Array.isArray(o))for(let S=0,T=_.length;S<T;S++){const y=_[S],b=o[y.materialIndex],L=Math.max(y.start,g.start),U=Math.min(c.count,Math.min(y.start+y.count,g.start+g.count));for(let I=L,F=U;I<F;I+=3){const R=c.getX(I),E=c.getX(I+1),D=c.getX(I+2);r=Va(this,b,e,n,d,f,m,R,E,D),r&&(r.faceIndex=Math.floor(I/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{const S=Math.max(0,g.start),T=Math.min(c.count,g.start+g.count);for(let y=S,b=T;y<b;y+=3){const L=c.getX(y),U=c.getX(y+1),I=c.getX(y+2);r=Va(this,o,e,n,d,f,m,L,U,I),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}else if(h!==void 0)if(Array.isArray(o))for(let S=0,T=_.length;S<T;S++){const y=_[S],b=o[y.materialIndex],L=Math.max(y.start,g.start),U=Math.min(h.count,Math.min(y.start+y.count,g.start+g.count));for(let I=L,F=U;I<F;I+=3){const R=I,E=I+1,D=I+2;r=Va(this,b,e,n,d,f,m,R,E,D),r&&(r.faceIndex=Math.floor(I/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{const S=Math.max(0,g.start),T=Math.min(h.count,g.start+g.count);for(let y=S,b=T;y<b;y+=3){const L=y,U=y+1,I=y+2;r=Va(this,o,e,n,d,f,m,L,U,I),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}}}function qy(i,e,t,n,r,s,o,c){let h;if(e.side===Wn?h=n.intersectTriangle(o,s,r,!0,c):h=n.intersectTriangle(r,s,o,e.side===cr,c),h===null)return null;Ga.copy(c),Ga.applyMatrix4(i.matrixWorld);const d=t.ray.origin.distanceTo(Ga);return d<t.near||d>t.far?null:{distance:d,point:Ga.clone(),object:i}}function Va(i,e,t,n,r,s,o,c,h,d){i.getVertexPosition(c,ka),i.getVertexPosition(h,Ba),i.getVertexPosition(d,za);const f=qy(i,e,t,n,ka,Ba,za,Oh);if(f){const m=new K;li.getBarycoord(Oh,ka,Ba,za,m),r&&(f.uv=li.getInterpolatedAttribute(r,c,h,d,m,new yt)),s&&(f.uv1=li.getInterpolatedAttribute(s,c,h,d,m,new yt)),o&&(f.normal=li.getInterpolatedAttribute(o,c,h,d,m,new K),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const _={a:c,b:h,c:d,normal:new K,materialIndex:0};li.getNormal(ka,Ba,za,_.normal),f.face=_,f.barycoord=m}return f}const Ns=new Kt,kh=new Kt,Bh=new Kt,Yy=new Kt,zh=new St,Wa=new K,yl=new Ii,Hh=new St,bl=new ha;class Ky extends Zn{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=mh,this.bindMatrix=new St,this.bindMatrixInverse=new St,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Li),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wa),this.boundingBox.expandByPoint(Wa)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ii),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wa),this.boundingSphere.expandByPoint(Wa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yl.copy(this.boundingSphere),yl.applyMatrix4(r),e.ray.intersectsSphere(yl)!==!1&&(Hh.copy(r).invert(),bl.copy(e.ray).applyMatrix4(Hh),!(this.boundingBox!==null&&bl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,bl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Kt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===mh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===K1?this.bindMatrixInverse.copy(this.bindMatrix).invert():ft("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,r=this.geometry;kh.fromBufferAttribute(r.attributes.skinIndex,e),Bh.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Ns.copy(t),t.set(0,0,0,0)):(Ns.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ns.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){const o=Bh.getComponent(s);if(o!==0){const c=kh.getComponent(s);zh.multiplyMatrices(n.bones[c].matrixWorld,n.boneInverses[c]),t.addScaledVector(Yy.copy(Ns).applyMatrix4(zh),o)}}return t.isVector4&&(t.w=Ns.w),t.applyMatrix4(this.bindMatrixInverse)}}class Lf extends Qt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Zc extends vn{constructor(e=null,t=1,n=1,r,s,o,c,h,d=dn,f=dn,m,_){super(null,o,c,h,d,f,r,s,m,_),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Gh=new St,$y=new St;class Jc{constructor(e=[],t=[]){this.uuid=Pi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ft("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new St)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new St;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const c=e[s]?e[s].matrixWorld:$y;Gh.multiplyMatrices(c,t[s]),Gh.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new Jc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Zc(t,e,e,ci,ti);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){const s=e.bones[n];let o=t[s];o===void 0&&(ft("Skeleton: No bone found with UUID:",s),o=new Lf),this.bones.push(o),this.boneInverses.push(new St().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const o=t[r];e.bones.push(o.uuid);const c=n[r];e.boneInverses.push(c.toArray())}return e}}class Mo extends ni{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const $r=new St,Vh=new St,Xa=[],Wh=new Li,Zy=new St,Fs=new Zn,Us=new Ii;class Jy extends Zn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Zy)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),Wh.copy(e.boundingBox).applyMatrix4($r),this.boundingBox.union(Wh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),Us.copy(e.boundingSphere).applyMatrix4($r),this.boundingSphere.union(Us)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let c=0;c<n.length;c++)n[c]=r[o+c]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Fs.geometry=this.geometry,Fs.material=this.material,Fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Us.copy(this.boundingSphere),Us.applyMatrix4(n),e.ray.intersectsSphere(Us)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,$r),Vh.multiplyMatrices(n,$r),Fs.matrixWorld=Vh,Fs.raycast(e,Xa);for(let o=0,c=Xa.length;o<c;o++){const h=Xa[o];h.instanceId=s,h.object=this,t.push(h)}Xa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Mo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zc(new Float32Array(r*this.count),r,this.count,Gc,ti));const s=this.morphTexture.source.data.data;let o=0;for(let d=0;d<n.length;d++)o+=n[d];const c=this.geometry.morphTargetsRelative?1:1-o,h=r*e;return s[h]=c,s.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Tr=new Ii,Qy=new yt(.5,.5),ja=new K;class oa{constructor(e=new Vi,t=new Vi,n=new Vi,r=new Vi,s=new Vi,o=new Vi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(r),c[4].copy(s),c[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ui,n=!1){const r=this.planes,s=e.elements,o=s[0],c=s[1],h=s[2],d=s[3],f=s[4],m=s[5],_=s[6],g=s[7],S=s[8],T=s[9],y=s[10],b=s[11],L=s[12],U=s[13],I=s[14],F=s[15];if(r[0].setComponents(d-o,g-f,b-S,F-L).normalize(),r[1].setComponents(d+o,g+f,b+S,F+L).normalize(),r[2].setComponents(d+c,g+m,b+T,F+U).normalize(),r[3].setComponents(d-c,g-m,b-T,F-U).normalize(),n)r[4].setComponents(h,_,y,I).normalize(),r[5].setComponents(d-h,g-_,b-y,F-I).normalize();else if(r[4].setComponents(d-h,g-_,b-y,F-I).normalize(),t===ui)r[5].setComponents(d+h,g+_,b+y,F+I).normalize();else if(t===sa)r[5].setComponents(h,_,y,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Tr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Tr)}intersectsSprite(e){Tr.center.set(0,0,0);const t=Qy.distanceTo(e.center);return Tr.radius=.7071067811865476+t,Tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Tr)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(ja.x=r.normal.x>0?e.max.x:e.min.x,ja.y=r.normal.y>0?e.max.y:e.min.y,ja.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ja)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Xh=new St;class Qc{constructor(){this.coordinateSystem=ui,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Xh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new oa),n[r].setFromProjectionMatrix(Xh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new oa),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new Qc().copy(this)}}class If extends Ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Eo=new K,wo=new K,jh=new St,Os=new ha,qa=new Ii,xl=new K,qh=new K;class eu extends Qt{constructor(e=new kn,t=new If){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Eo.fromBufferAttribute(t,r-1),wo.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Eo.distanceTo(wo);e.setAttribute("lineDistance",new rn(n,1))}else ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(r),qa.radius+=s,e.ray.intersectsSphere(qa)===!1)return;jh.copy(r).invert(),Os.copy(e.ray).applyMatrix4(jh);const c=s/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,d=this.isLineSegments?2:1,f=n.index,_=n.attributes.position;if(f!==null){const g=Math.max(0,o.start),S=Math.min(f.count,o.start+o.count);for(let T=g,y=S-1;T<y;T+=d){const b=f.getX(T),L=f.getX(T+1),U=Ya(this,e,Os,h,b,L,T);U&&t.push(U)}if(this.isLineLoop){const T=f.getX(S-1),y=f.getX(g),b=Ya(this,e,Os,h,T,y,S-1);b&&t.push(b)}}else{const g=Math.max(0,o.start),S=Math.min(_.count,o.start+o.count);for(let T=g,y=S-1;T<y;T+=d){const b=Ya(this,e,Os,h,T,T+1,T);b&&t.push(b)}if(this.isLineLoop){const T=Ya(this,e,Os,h,S-1,g,S-1);T&&t.push(T)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}}function Ya(i,e,t,n,r,s,o){const c=i.geometry.attributes.position;if(Eo.fromBufferAttribute(c,r),wo.fromBufferAttribute(c,s),t.distanceSqToSegment(Eo,wo,xl,qh)>n)return;xl.applyMatrix4(i.matrixWorld);const d=e.ray.origin.distanceTo(xl);if(!(d<e.near||d>e.far))return{distance:d,point:qh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Yh=new K,Kh=new K;class eb extends eu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Yh.fromBufferAttribute(t,r),Kh.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Yh.distanceTo(Kh);e.setAttribute("lineDistance",new rn(n,1))}else ft("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class tb extends eu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Df extends Ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const $h=new St,Mc=new ha,Ka=new Ii,$a=new K;class nb extends Qt{constructor(e=new kn,t=new Df){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(r),Ka.radius+=s,e.ray.intersectsSphere(Ka)===!1)return;$h.copy(r).invert(),Mc.copy(e.ray).applyMatrix4($h);const c=s/((this.scale.x+this.scale.y+this.scale.z)/3),h=c*c,d=n.index,m=n.attributes.position;if(d!==null){const _=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let S=_,T=g;S<T;S++){const y=d.getX(S);$a.fromBufferAttribute(m,y),Zh($a,y,h,r,e,t,this)}}else{const _=Math.max(0,o.start),g=Math.min(m.count,o.start+o.count);for(let S=_,T=g;S<T;S++)$a.fromBufferAttribute(m,S),Zh($a,S,h,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}}function Zh(i,e,t,n,r,s,o){const c=Mc.distanceSqToPoint(i);if(c<t){const h=new K;Mc.closestPointToPoint(i,h),h.applyMatrix4(n);const d=r.ray.origin.distanceTo(h);if(d<r.near||d>r.far)return;s.push({distance:d,distanceToRay:Math.sqrt(c),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Nf extends vn{constructor(e=[],t=cs,n,r,s,o,c,h,d,f){super(e,t,n,r,s,o,c,h,d,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class fs extends vn{constructor(e,t,n=Ri,r,s,o,c=dn,h=dn,d,f=ur,m=1){if(f!==ur&&f!==or)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:e,height:t,depth:m};super(_,r,s,o,c,h,f,n,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Kc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Ff extends fs{constructor(e,t=Ri,n=cs,r,s,o=dn,c=dn,h,d=ur){const f={width:e,height:e,depth:1},m=[f,f,f,f,f,f];super(e,e,t,n,r,s,o,c,h,d),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Uf extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class _s extends kn{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const c=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const h=[],d=[],f=[],m=[];let _=0,g=0;S("z","y","x",-1,-1,n,t,e,o,s,0),S("z","y","x",1,-1,n,t,-e,o,s,1),S("x","z","y",1,1,e,n,t,r,o,2),S("x","z","y",1,-1,e,n,-t,r,o,3),S("x","y","z",1,-1,e,t,n,r,s,4),S("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(h),this.setAttribute("position",new rn(d,3)),this.setAttribute("normal",new rn(f,3)),this.setAttribute("uv",new rn(m,2));function S(T,y,b,L,U,I,F,R,E,D,G){const N=I/E,q=F/D,Y=I/2,ie=F/2,B=R/2,te=E+1,le=D+1;let re=0,Me=0;const ue=new K;for(let pe=0;pe<le;pe++){const ye=pe*q-ie;for(let Ye=0;Ye<te;Ye++){const it=Ye*N-Y;ue[T]=it*L,ue[y]=ye*U,ue[b]=B,d.push(ue.x,ue.y,ue.z),ue[T]=0,ue[y]=0,ue[b]=R>0?1:-1,f.push(ue.x,ue.y,ue.z),m.push(Ye/E),m.push(1-pe/D),re+=1}}for(let pe=0;pe<D;pe++)for(let ye=0;ye<E;ye++){const Ye=_+ye+te*pe,it=_+ye+te*(pe+1),ee=_+(ye+1)+te*(pe+1),Se=_+(ye+1)+te*pe;h.push(Ye,it,Se),h.push(it,ee,Se),Me+=6}c.addGroup(g,Me,G),g+=Me,_+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class tu extends kn{constructor(e=1,t=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],c=[],h=[],d=[],f=t/2,m=Math.PI/2*e,_=t,g=2*m+_,S=n*2+s,T=r+1,y=new K,b=new K;for(let L=0;L<=S;L++){let U=0,I=0,F=0,R=0;if(L<=n){const G=L/n,N=G*Math.PI/2;I=-f-e*Math.cos(N),F=e*Math.sin(N),R=-e*Math.cos(N),U=G*m}else if(L<=n+s){const G=(L-n)/s;I=-f+G*t,F=e,R=0,U=m+G*_}else{const G=(L-n-s)/n,N=G*Math.PI/2;I=f+e*Math.sin(N),F=e*Math.cos(N),R=e*Math.sin(N),U=m+_+G*m}const E=Math.max(0,Math.min(1,U/g));let D=0;L===0?D=.5/r:L===S&&(D=-.5/r);for(let G=0;G<=r;G++){const N=G/r,q=N*Math.PI*2,Y=Math.sin(q),ie=Math.cos(q);b.x=-F*ie,b.y=I,b.z=F*Y,c.push(b.x,b.y,b.z),y.set(-F*ie,R,F*Y),y.normalize(),h.push(y.x,y.y,y.z),d.push(N+D,E)}if(L>0){const G=(L-1)*T;for(let N=0;N<r;N++){const q=G+N,Y=G+N+1,ie=L*T+N,B=L*T+N+1;o.push(q,Y,ie),o.push(Y,B,ie)}}}this.setIndex(o),this.setAttribute("position",new rn(c,3)),this.setAttribute("normal",new rn(h,3)),this.setAttribute("uv",new rn(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class nu extends kn{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,c=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:c,thetaLength:h};const d=this;r=Math.floor(r),s=Math.floor(s);const f=[],m=[],_=[],g=[];let S=0;const T=[],y=n/2;let b=0;L(),o===!1&&(e>0&&U(!0),t>0&&U(!1)),this.setIndex(f),this.setAttribute("position",new rn(m,3)),this.setAttribute("normal",new rn(_,3)),this.setAttribute("uv",new rn(g,2));function L(){const I=new K,F=new K;let R=0;const E=(t-e)/n;for(let D=0;D<=s;D++){const G=[],N=D/s,q=N*(t-e)+e;for(let Y=0;Y<=r;Y++){const ie=Y/r,B=ie*h+c,te=Math.sin(B),le=Math.cos(B);F.x=q*te,F.y=-N*n+y,F.z=q*le,m.push(F.x,F.y,F.z),I.set(te,E,le).normalize(),_.push(I.x,I.y,I.z),g.push(ie,1-N),G.push(S++)}T.push(G)}for(let D=0;D<r;D++)for(let G=0;G<s;G++){const N=T[G][D],q=T[G+1][D],Y=T[G+1][D+1],ie=T[G][D+1];(e>0||G!==0)&&(f.push(N,q,ie),R+=3),(t>0||G!==s-1)&&(f.push(q,Y,ie),R+=3)}d.addGroup(b,R,0),b+=R}function U(I){const F=S,R=new yt,E=new K;let D=0;const G=I===!0?e:t,N=I===!0?1:-1;for(let Y=1;Y<=r;Y++)m.push(0,y*N,0),_.push(0,N,0),g.push(.5,.5),S++;const q=S;for(let Y=0;Y<=r;Y++){const B=Y/r*h+c,te=Math.cos(B),le=Math.sin(B);E.x=G*le,E.y=y*N,E.z=G*te,m.push(E.x,E.y,E.z),_.push(0,N,0),R.x=te*.5+.5,R.y=le*.5*N+.5,g.push(R.x,R.y),S++}for(let Y=0;Y<r;Y++){const ie=F+Y,B=q+Y;I===!0?f.push(B,B+1,ie):f.push(B+1,B,ie),D+=3}d.addGroup(b,D,I===!0?1:2),b+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nu(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class gs extends kn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,c=Math.floor(n),h=Math.floor(r),d=c+1,f=h+1,m=e/c,_=t/h,g=[],S=[],T=[],y=[];for(let b=0;b<f;b++){const L=b*_-o;for(let U=0;U<d;U++){const I=U*m-s;S.push(I,-L,0),T.push(0,0,1),y.push(U/c),y.push(1-b/h)}}for(let b=0;b<h;b++)for(let L=0;L<c;L++){const U=L+d*b,I=L+d*(b+1),F=L+1+d*(b+1),R=L+1+d*b;g.push(U,I,R),g.push(I,F,R)}this.setIndex(g),this.setAttribute("position",new rn(S,3)),this.setAttribute("normal",new rn(T,3)),this.setAttribute("uv",new rn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gs(e.width,e.height,e.widthSegments,e.heightSegments)}}class iu extends kn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const h=Math.min(o+c,Math.PI);let d=0;const f=[],m=new K,_=new K,g=[],S=[],T=[],y=[];for(let b=0;b<=n;b++){const L=[],U=b/n,I=o+U*c,F=e*Math.cos(I),R=Math.sqrt(e*e-F*F);let E=0;b===0&&o===0?E=.5/t:b===n&&h===Math.PI&&(E=-.5/t);for(let D=0;D<=t;D++){const G=D/t,N=r+G*s;m.x=-R*Math.cos(N),m.y=F,m.z=R*Math.sin(N),S.push(m.x,m.y,m.z),_.copy(m).normalize(),T.push(_.x,_.y,_.z),y.push(G+E,1-U),L.push(d++)}f.push(L)}for(let b=0;b<n;b++)for(let L=0;L<t;L++){const U=f[b][L+1],I=f[b][L],F=f[b+1][L],R=f[b+1][L+1];(b!==0||o>0)&&g.push(U,I,R),(b!==n-1||h<Math.PI)&&g.push(I,F,R)}this.setIndex(g),this.setAttribute("position",new rn(S,3)),this.setAttribute("normal",new rn(T,3)),this.setAttribute("uv",new rn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new iu(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function ps(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(Jh(r))r.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Jh(r[0])){const s=[];for(let o=0,c=r.length;o<c;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function In(i){const e={};for(let t=0;t<i.length;t++){const n=ps(i[t]);for(const r in n)e[r]=n[r]}return e}function Jh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ib(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Of(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}const rb={clone:ps,merge:In};var sb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ab=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nr extends Ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sb,this.fragmentShader=ab,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ps(e.uniforms),this.uniformsGroups=ib(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new vt().setHex(r.value);break;case"v2":this.uniforms[n].value=new yt().fromArray(r.value);break;case"v3":this.uniforms[n].value=new K().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Kt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Mt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new St().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ob extends Nr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class os extends Ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sc,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fi extends os{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new yt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ss('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ss('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class lb extends Ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=J1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class cb extends Ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function rr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function js(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function ub(i){function e(r,s){return i[r]-i[s]}const t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Qh(i,e,t){const n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){const c=t[s]*e;for(let h=0;h!==e;++h)r[o++]=i[c+h]}return r}function hb(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}class vs{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<r)){for(let c=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(s=r,r=t[++n],e<r)break t}o=t.length;break n}if(!(e>=s)){const c=t[1];e<c&&(n=2,s=c);for(let h=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(r=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){const c=n+o>>>1;e<t[c]?o=c:n=c+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class db extends vs{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gh,endingEnd:gh}}intervalChanged_(e,t,n){const r=this.parameterPositions;let s=e-2,o=e+1,c=r[s],h=r[o];if(c===void 0)switch(this.getSettings_().endingStart){case vh:s=e,c=2*t-n;break;case yh:s=r.length-2,c=t+r[s]-r[s+1];break;default:s=e,c=n}if(h===void 0)switch(this.getSettings_().endingEnd){case vh:o=e,h=2*n-t;break;case yh:o=1,h=n+r[1]-r[0];break;default:o=e-1,h=t}const d=(n-t)*.5,f=this.valueSize;this._weightPrev=d/(t-c),this._weightNext=d/(h-n),this._offsetPrev=s*f,this._offsetNext=o*f}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=e*c,d=h-c,f=this._offsetPrev,m=this._offsetNext,_=this._weightPrev,g=this._weightNext,S=(n-t)/(r-t),T=S*S,y=T*S,b=-_*y+2*_*T-_*S,L=(1+_)*y+(-1.5-2*_)*T+(-.5+_)*S+1,U=(-1-g)*y+(1.5+g)*T+.5*S,I=g*y-g*T;for(let F=0;F!==c;++F)s[F]=b*o[f+F]+L*o[d+F]+U*o[h+F]+I*o[m+F];return s}}class fb extends vs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=e*c,d=h-c,f=(n-t)/(r-t),m=1-f;for(let _=0;_!==c;++_)s[_]=o[d+_]*m+o[h+_]*f;return s}}class pb extends vs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class mb extends vs{interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=e*c,d=h-c,f=this.inTangents,m=this.outTangents;if(!f||!m){const S=(n-t)/(r-t),T=1-S;for(let y=0;y!==c;++y)s[y]=o[d+y]*T+o[h+y]*S;return s}const _=c*2,g=e-1;for(let S=0;S!==c;++S){const T=o[d+S],y=o[h+S],b=g*_+S*2,L=m[b],U=m[b+1],I=e*_+S*2,F=f[I],R=f[I+1],E=gb(n,t,L,F,r);s[S]=kf(E,T,U,R,y)}return s}}function kf(i,e,t,n,r){const s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function _b(i,e,t,n,r){const s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function gb(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){const c=kf(s,e,t,n,r)-i;if(Math.abs(c)<1e-10)break;const h=_b(s,e,t,n,r);if(Math.abs(h)<1e-10)break;s=Math.max(0,Math.min(1,s-c/h))}return s}class pi{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rr(t,this.TimeBufferType),this.values=rr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rr(e.times,Array),values:rr(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),js(e.settings)&&(n.settings={inTangents:rr(e.settings.inTangents,Array),outTangents:rr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pb(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fb(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new db(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new mb(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ia:t=this.InterpolantFactoryMethodDiscrete;break;case ra:t=this.InterpolantFactoryMethodLinear;break;case Zo:t=this.InterpolantFactoryMethodSmooth;break;case _h:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ft("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ia;case this.InterpolantFactoryMethodLinear:return ra;case this.InterpolantFactoryMethodSmooth:return Zo;case this.InterpolantFactoryMethodBezier:return _h}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;js(this.settings)&&(ed(this.settings.inTangents,e),ed(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;js(this.settings)&&(td(this.settings.inTangents,e),td(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,r=n.length;let s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);const c=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*c,o*c)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(xt("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,r=this.values,s=n.length;s===0&&(xt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==s;c++){const h=n[c];if(typeof h=="number"&&isNaN(h)){xt("KeyframeTrack: Time is not a valid number.",this,c,h),e=!1;break}if(o!==null&&o>h){xt("KeyframeTrack: Out of order keys.",this,c,h,o),e=!1;break}o=h}if(r!==void 0&&oy(r))for(let c=0,h=r.length;c!==h;++c){const d=r[c];if(isNaN(d)){xt("KeyframeTrack: Value is not a valid number.",this,c,d),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Zo,s=e.length-1;let o=1;for(let c=1;c<s;++c){let h=!1;const d=e[c],f=e[c+1];if(d!==f&&(c!==1||d!==e[0]))if(r)h=!0;else{const m=c*n,_=m-n,g=m+n;for(let S=0;S!==n;++S){const T=t[m+S];if(T!==t[_+S]||T!==t[g+S]){h=!0;break}}}if(h){if(c!==o){e[o]=e[c];const m=c*n,_=o*n;for(let g=0;g!==n;++g)t[_+g]=t[m+g]}++o}}if(s>0){e[o]=e[s];for(let c=s*n,h=o*n,d=0;d!==n;++d)t[h+d]=t[c+d];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,js(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}}function ed(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function td(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=ra;class ys extends pi{constructor(e,t,n){super(e,t,n)}}ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=ia;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;class Bf extends pi{constructor(e,t,n,r){super(e,t,n,r)}}Bf.prototype.ValueTypeName="color";class la extends pi{constructor(e,t,n,r){super(e,t,n,r)}}la.prototype.ValueTypeName="number";class vb extends vs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=(n-t)/(r-t);let d=e*c;for(let f=d+c;d!==f;d+=4)zt.slerpFlat(s,0,o,d-c,o,d,h);return s}}class ca extends pi{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new vb(this.times,this.values,this.getValueSize(),e)}}ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;class bs extends pi{constructor(e,t,n){super(e,t,n)}}bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=ia;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;class To extends pi{constructor(e,t,n,r){super(e,t,n,r)}}To.prototype.ValueTypeName="vector";class yb{constructor(e="",t=-1,n=[],r=$1){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Pi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,c=n.length;o!==c;++o)t.push(xb(n[o]).scale(r));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(pi.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){const s=t.length,o=[];for(let c=0;c<s;c++){let h=[],d=[];h.push((c+s-1)%s,c,(c+1)%s),d.push(0,1,0);const f=ub(h);h=Qh(h,1,f),d=Qh(d,1,f),!r&&h[0]===0&&(h.push(s),d.push(d[0])),o.push(new la(".morphTargetInfluences["+t[c].name+"]",h,d).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const r={},s=/^([\w-]*?)([\d]+)$/;for(let c=0,h=e.length;c<h;c++){const d=e[c],f=d.name.match(s);if(f&&f.length>1){const m=f[1];let _=r[m];_||(r[m]=_=[]),_.push(d)}}const o=[];for(const c in r)o.push(this.CreateFromMorphTargetSequence(c,r[c],t,n));return o}resetDuration(){const e=this.tracks;let t=0;for(let n=0,r=e.length;n!==r;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function bb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return la;case"vector":case"vector2":case"vector3":case"vector4":return To;case"color":return Bf;case"quaternion":return ca;case"bool":case"boolean":return ys;case"string":return bs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function xb(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=bb(i.type);if(i.times===void 0){const n=[],r=[];hb(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),js(i.settings)&&(t.settings={inTangents:rr(i.settings.inTangents,Float32Array),outTangents:rr(i.settings.outTangents,Float32Array)}),t}const Xi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(nd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!nd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function nd(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Sb{constructor(e,t,n){const r=this;let s=!1,o=0,c=0,h;const d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){c++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,c),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,c),o===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),h?h(f):f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,m){return d.push(f,m),this},this.removeHandler=function(f){const m=d.indexOf(f);return m!==-1&&d.splice(m,2),this},this.getHandler=function(f){for(let m=0,_=d.length;m<_;m+=2){const g=d[m],S=d[m+1];if(g.global&&(g.lastIndex=0),g.test(f))return S}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Mb=new Sb;class xs{constructor(e){this.manager=e!==void 0?e:Mb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}xs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Hi={};class Eb extends Error{constructor(e,t){super(e),this.response=t}}class zf extends xs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Xi.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Hi[e]!==void 0){Hi[e].push({onLoad:t,onProgress:n,onError:r});return}Hi[e]=[],Hi[e].push({onLoad:t,onProgress:n,onError:r});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),c=this.mimeType,h=this.responseType;fetch(o).then(d=>{if(d.status===200||d.status===0){if(d.status===0&&ft("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||d.body===void 0||d.body.getReader===void 0)return d;const f=Hi[e],m=d.body.getReader(),_=d.headers.get("X-File-Size")||d.headers.get("Content-Length"),g=_?parseInt(_):0,S=g!==0;let T=0;const y=new ReadableStream({start(b){L();function L(){m.read().then(({done:U,value:I})=>{if(U)b.close();else{T+=I.byteLength;const F=new ProgressEvent("progress",{lengthComputable:S,loaded:T,total:g});for(let R=0,E=f.length;R<E;R++){const D=f[R];D.onProgress&&D.onProgress(F)}b.enqueue(I),L()}},U=>{b.error(U)})}}});return new Response(y)}else throw new Eb(`fetch for "${d.url}" responded with ${d.status}: ${d.statusText}`,d)}).then(d=>{switch(h){case"arraybuffer":return d.arrayBuffer();case"blob":return d.blob();case"document":return d.text().then(f=>new DOMParser().parseFromString(f,c));case"json":return d.json();default:if(c==="")return d.text();{const m=/charset="?([^;"\s]*)"?/i.exec(c),_=m&&m[1]?m[1].toLowerCase():void 0,g=new TextDecoder(_);return d.arrayBuffer().then(S=>g.decode(S))}}}).then(d=>{Xi.add(`file:${e}`,d);const f=Hi[e];delete Hi[e];for(let m=0,_=f.length;m<_;m++){const g=f[m];g.onLoad&&g.onLoad(d)}}).catch(d=>{const f=Hi[e];if(f===void 0)throw this.manager.itemError(e),d;delete Hi[e];for(let m=0,_=f.length;m<_;m++){const g=f[m];g.onError&&g.onError(d)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Zr=new WeakMap;class wb extends xs{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Xi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let m=Zr.get(o);m===void 0&&(m=[],Zr.set(o,m)),m.push({onLoad:t,onError:r})}return o}const c=aa("img");function h(){f(),t&&t(this);const m=Zr.get(this)||[];for(let _=0;_<m.length;_++){const g=m[_];g.onLoad&&g.onLoad(this)}Zr.delete(this),s.manager.itemEnd(e)}function d(m){f(),r&&r(m),Xi.remove(`image:${e}`);const _=Zr.get(this)||[];for(let g=0;g<_.length;g++){const S=_[g];S.onError&&S.onError(m)}Zr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){c.removeEventListener("load",h,!1),c.removeEventListener("error",d,!1)}return c.addEventListener("load",h,!1),c.addEventListener("error",d,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),Xi.add(`image:${e}`,c),s.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}}class Tb extends xs{constructor(e){super(e)}load(e,t,n,r){const s=new vn,o=new wb(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(c){s.image=c,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class Lo extends Qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Ab extends Lo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Sl=new St,id=new K,rd=new K;class ru{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oa,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;id.setFromMatrixPosition(e.matrixWorld),t.position.copy(id),rd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Sl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Sl,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,c=r?r.w/s.y:1,h=r?r.x/s.x:0,d=r?r.y/s.y:0;e.coordinateSystem===sa||e.reversedDepth?t.set(.5*o,0,0,.5*o+h,0,.5*c,0,.5*c+d,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+h,0,.5*c,0,.5*c+d,0,0,.5,.5,0,0,0,1),t.multiply(Sl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Za=new K,Ja=new zt,yi=new K;class Hf extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Za,Ja,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Za,Ja,yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Za,Ja,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Za,Ja,yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const tr=new K,sd=new yt,ad=new yt;class Dn extends Hf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Zs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ds*2*Math.atan(Math.tan(Zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(tr.x,tr.y).multiplyScalar(-e/tr.z),tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(tr.x,tr.y).multiplyScalar(-e/tr.z)}getViewSize(e,t){return this.getViewBounds(e,sd,ad),t.subVectors(ad,sd)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Zs*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const h=o.fullWidth,d=o.fullHeight;s+=o.offsetX*r/h,t-=o.offsetY*n/d,r*=o.width/h,n*=o.height/d}const c=this.filmOffset;c!==0&&(s+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Rb extends ru{constructor(){super(new Dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=ds*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Cb extends Lo{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Rb}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Pb extends ru{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0}}class Lb extends Lo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Pb}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class da extends Hf{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,c=r+t,h=r-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,o=s+d*this.view.width,c-=f*this.view.offsetY,h=c-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,c,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Ib extends ru{constructor(){super(new da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ec extends Lo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new Ib}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Qs{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Ml=new WeakMap;class Db extends xs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ft("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ft("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Xi.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(d=>{Ml.has(o)===!0?(r&&r(Ml.get(o)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(d),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);return}const c={};c.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",c.headers=this.requestHeader,c.priority=this.priority,c.cache=this.cache,c.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const h=fetch(e,c).then(function(d){return d.blob()}).then(function(d){return createImageBitmap(d,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(d){return Xi.add(`image-bitmap:${e}`,d),t&&t(d),s.manager.itemEnd(e),d}).catch(function(d){r&&r(d),Ml.set(h,d),Xi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Xi.add(`image-bitmap:${e}`,h),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Jr=-90,Qr=1;class wc extends Qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Dn(Jr,Qr,e,t);r.layers=this.layers,this.add(r);const s=new Dn(Jr,Qr,e,t);s.layers=this.layers,this.add(s);const o=new Dn(Jr,Qr,e,t);o.layers=this.layers,this.add(o);const c=new Dn(Jr,Qr,e,t);c.layers=this.layers,this.add(c);const h=new Dn(Jr,Qr,e,t);h.layers=this.layers,this.add(h);const d=new Dn(Jr,Qr,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,c,h]=t;for(const d of t)this.remove(d);if(e===ui)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,c,h,d,f]=this.children,m=e.getRenderTarget(),_=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),S=e.xr.enabled;e.xr.enabled=!1;const T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,4,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),n.texture.mipmapsAutoUpdate=T,e.setRenderTarget(n,5,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(m,_,g),e.xr.enabled=S,n.texture.needsPMREMUpdate=!0}}class Nb extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const su="\\[\\]\\.:\\/",Fb=new RegExp("["+su+"]","g"),au="[^"+su+"]",Ub="[^"+su.replace("\\.","")+"]",Ob=/((?:WC+[\/:])*)/.source.replace("WC",au),kb=/(WCOD+)?/.source.replace("WCOD",Ub),Bb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),zb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),Hb=new RegExp("^"+Ob+kb+Bb+zb+"$"),Gb=["material","materials","bones","map"];class Vb{constructor(e,t,n){const r=n||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class jt{constructor(e,t,n){this.path=t,this.parsedPath=n||jt.parseTrackName(t),this.node=jt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new jt.Composite(e,t,n):new jt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fb,"")}static parseTrackName(e){const t=Hb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=n.nodeName.substring(r+1);Gb.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let o=0;o<s.length;o++){const c=s[o];if(c.name===t||c.uuid===t)return c;const h=n(c.children);if(h)return h}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,r=t.propertyName;let s=t.propertyIndex;if(e||(e=jt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let d=t.objectIndex;switch(n){case"materials":if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===d){d=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(d!==void 0){if(e[d]===void 0){xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}const o=e[r];if(o===void 0){const d=t.nodeName;xt("PropertyBinding: Trying to update property for track: "+d+"."+r+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}jt.Composite=Vb;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class od{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Pt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Pt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Wb extends dr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function ld(i,e,t,n){const r=Xb(n);switch(t){case gf:return i*e;case Gc:return i*e/r.components*r.byteLength;case Vc:return i*e/r.components*r.byteLength;case Dr:return i*e*2/r.components*r.byteLength;case Wc:return i*e*2/r.components*r.byteLength;case vf:return i*e*3/r.components*r.byteLength;case ci:return i*e*4/r.components*r.byteLength;case Xc:return i*e*4/r.components*r.byteLength;case oo:case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case co:case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jl:case Yl:return Math.max(i,16)*Math.max(e,8)/4;case Xl:case ql:return Math.max(i,8)*Math.max(e,8)/2;case Kl:case $l:case Jl:case Ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zl:case vo:case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case mc:case _c:case gc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vc:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case yo:case bc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xb(i){switch(i){case qn:case ff:return{byteLength:1,components:1};case na:case pf:case Ci:return{byteLength:2,components:1};case zc:case Hc:return{byteLength:2,components:4};case Ri:case Bc:case ti:return{byteLength:4,components:1};case mf:case _f:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oc}}));typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oc);function Gf(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function jb(i){const e=new WeakMap;function t(c,h){const d=c.array,f=c.usage,m=d.byteLength,_=i.createBuffer();i.bindBuffer(h,_),i.bufferData(h,d,f),c.onUploadCallback();let g;if(d instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)g=i.HALF_FLOAT;else if(d instanceof Uint16Array)c.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=i.SHORT;else if(d instanceof Uint32Array)g=i.UNSIGNED_INT;else if(d instanceof Int32Array)g=i.INT;else if(d instanceof Int8Array)g=i.BYTE;else if(d instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:m}}function n(c,h,d){const f=h.array,m=h.updateRanges;if(i.bindBuffer(d,c),m.length===0)i.bufferSubData(d,0,f);else{m.sort((g,S)=>g.start-S.start);let _=0;for(let g=1;g<m.length;g++){const S=m[_],T=m[g];T.start<=S.start+S.count+1?S.count=Math.max(S.count,T.start+T.count-S.start):(++_,m[_]=T)}m.length=_+1;for(let g=0,S=m.length;g<S;g++){const T=m[g];i.bufferSubData(d,T.start*f.BYTES_PER_ELEMENT,f,T.start,T.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function s(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=e.get(c);h&&(i.deleteBuffer(h.buffer),e.delete(c))}function o(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const d=e.get(c);if(d===void 0)e.set(c,t(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,c,h),d.version=c.version}}return{get:r,remove:s,update:o}}var qb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yb=`#ifdef USE_ALPHAHASH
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
#endif`,Kb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$b=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qb=`#ifdef USE_AOMAP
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
#endif`,ex=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tx=`#ifdef USE_BATCHING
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
#endif`,nx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ax=`#ifdef USE_IRIDESCENCE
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
#endif`,ox=`#ifdef USE_BUMPMAP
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
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_x=`#define PI 3.141592653589793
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
} // validated`,gx=`vec3 transformedNormal = objectNormal;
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
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ex=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ix=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dx=`#ifdef USE_GRADIENTMAP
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
}`,Nx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ox=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kx=`#ifdef USE_ENVMAP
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
#endif`,Bx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vx=`PhysicalMaterial material;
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
#endif`,Wx=`uniform sampler2D dfgLUT;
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
}`,Xx=`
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
#endif`,jx=`#if defined( RE_IndirectDiffuse )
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
#endif`,qx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nS=`#if defined( USE_POINTS_UV )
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
#endif`,iS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,aS=`#if defined( USE_MORPHCOLORS )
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
#endif`,oS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lS=`#ifdef USE_MORPHTARGETS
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
#endif`,cS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mS=`#ifdef USE_NORMALMAP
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
#endif`,_S=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,SS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,MS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ES=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,TS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,AS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,RS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,CS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,PS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,LS=`float getShadowMask() {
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
}`,IS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,DS=`#ifdef USE_SKINNING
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
#endif`,NS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,FS=`#ifdef USE_SKINNING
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
#endif`,US=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,OS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,BS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zS=`#ifdef USE_TRANSMISSION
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
#endif`,HS=`#ifdef USE_TRANSMISSION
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
#endif`,GS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qS=`uniform sampler2D t2D;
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
}`,YS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KS=`uniform float backgroundBlurriness;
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
}`,$S=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JS=`#include <common>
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
}`,QS=`#if DEPTH_PACKING == 3200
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
}`,eM=`#define DISTANCE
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
}`,tM=`#define DISTANCE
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
}`,nM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rM=`uniform float scale;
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
}`,sM=`uniform vec3 diffuse;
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
}`,aM=`#include <common>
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
}`,oM=`uniform vec3 diffuse;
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
}`,lM=`#define LAMBERT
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
}`,cM=`#define LAMBERT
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
}`,uM=`#define MATCAP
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
}`,hM=`#define MATCAP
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
}`,dM=`#define NORMAL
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
}`,fM=`#define NORMAL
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
}`,pM=`#define PHONG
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
}`,mM=`#define PHONG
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
}`,_M=`#define STANDARD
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
}`,gM=`#define STANDARD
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
}`,vM=`#define TOON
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
}`,yM=`#define TOON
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
}`,bM=`uniform float size;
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
}`,xM=`uniform vec3 diffuse;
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
}`,SM=`#include <common>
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
}`,MM=`uniform vec3 color;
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
}`,EM=`uniform float rotation;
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
}`,wM=`uniform vec3 diffuse;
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
}`,Rt={alphahash_fragment:qb,alphahash_pars_fragment:Yb,alphamap_fragment:Kb,alphamap_pars_fragment:$b,alphatest_fragment:Zb,alphatest_pars_fragment:Jb,aomap_fragment:Qb,aomap_pars_fragment:ex,batching_pars_vertex:tx,batching_vertex:nx,begin_vertex:ix,beginnormal_vertex:rx,bsdfs:sx,iridescence_fragment:ax,bumpmap_pars_fragment:ox,clipping_planes_fragment:lx,clipping_planes_pars_fragment:cx,clipping_planes_pars_vertex:ux,clipping_planes_vertex:hx,color_fragment:dx,color_pars_fragment:fx,color_pars_vertex:px,color_vertex:mx,common:_x,defaultnormal_vertex:gx,displacementmap_pars_vertex:vx,displacementmap_vertex:yx,emissivemap_fragment:bx,emissivemap_pars_fragment:xx,colorspace_fragment:Sx,colorspace_pars_fragment:Mx,envmap_fragment:Ex,envmap_common_pars_fragment:wx,envmap_pars_fragment:Tx,envmap_pars_vertex:Ax,envmap_physical_pars_fragment:kx,envmap_vertex:Rx,fog_vertex:Cx,fog_pars_vertex:Px,fog_fragment:Lx,fog_pars_fragment:Ix,gradientmap_pars_fragment:Dx,lightmap_pars_fragment:Nx,lights_lambert_fragment:Fx,lights_lambert_pars_fragment:Ux,lights_pars_begin:Ox,lights_toon_fragment:Bx,lights_toon_pars_fragment:zx,lights_phong_fragment:Hx,lights_phong_pars_fragment:Gx,lights_physical_fragment:Vx,lights_physical_pars_fragment:Wx,lights_fragment_begin:Xx,lights_fragment_maps:jx,lights_fragment_end:qx,lightprobes_pars_fragment:Yx,logdepthbuf_fragment:Kx,logdepthbuf_pars_fragment:$x,logdepthbuf_pars_vertex:Zx,logdepthbuf_vertex:Jx,map_fragment:Qx,map_pars_fragment:eS,map_particle_fragment:tS,map_particle_pars_fragment:nS,metalnessmap_fragment:iS,metalnessmap_pars_fragment:rS,morphinstance_vertex:sS,morphcolor_vertex:aS,morphnormal_vertex:oS,morphtarget_pars_vertex:lS,morphtarget_vertex:cS,normal_fragment_begin:uS,normal_fragment_maps:hS,normal_pars_fragment:dS,normal_pars_vertex:fS,normal_vertex:pS,normalmap_pars_fragment:mS,clearcoat_normal_fragment_begin:_S,clearcoat_normal_fragment_maps:gS,clearcoat_pars_fragment:vS,iridescence_pars_fragment:yS,opaque_fragment:bS,packing:xS,premultiplied_alpha_fragment:SS,project_vertex:MS,dithering_fragment:ES,dithering_pars_fragment:wS,roughnessmap_fragment:TS,roughnessmap_pars_fragment:AS,shadowmap_pars_fragment:RS,shadowmap_pars_vertex:CS,shadowmap_vertex:PS,shadowmask_pars_fragment:LS,skinbase_vertex:IS,skinning_pars_vertex:DS,skinning_vertex:NS,skinnormal_vertex:FS,specularmap_fragment:US,specularmap_pars_fragment:OS,tonemapping_fragment:kS,tonemapping_pars_fragment:BS,transmission_fragment:zS,transmission_pars_fragment:HS,uv_pars_fragment:GS,uv_pars_vertex:VS,uv_vertex:WS,worldpos_vertex:XS,background_vert:jS,background_frag:qS,backgroundCube_vert:YS,backgroundCube_frag:KS,cube_vert:$S,cube_frag:ZS,depth_vert:JS,depth_frag:QS,distance_vert:eM,distance_frag:tM,equirect_vert:nM,equirect_frag:iM,linedashed_vert:rM,linedashed_frag:sM,meshbasic_vert:aM,meshbasic_frag:oM,meshlambert_vert:lM,meshlambert_frag:cM,meshmatcap_vert:uM,meshmatcap_frag:hM,meshnormal_vert:dM,meshnormal_frag:fM,meshphong_vert:pM,meshphong_frag:mM,meshphysical_vert:_M,meshphysical_frag:gM,meshtoon_vert:vM,meshtoon_frag:yM,points_vert:bM,points_frag:xM,shadow_vert:SM,shadow_frag:MM,sprite_vert:EM,sprite_frag:wM},$e={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},Si={basic:{uniforms:In([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:Rt.meshbasic_vert,fragmentShader:Rt.meshbasic_frag},lambert:{uniforms:In([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:Rt.meshlambert_vert,fragmentShader:Rt.meshlambert_frag},phong:{uniforms:In([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphong_vert,fragmentShader:Rt.meshphong_frag},standard:{uniforms:In([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag},toon:{uniforms:In([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new vt(0)}}]),vertexShader:Rt.meshtoon_vert,fragmentShader:Rt.meshtoon_frag},matcap:{uniforms:In([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:Rt.meshmatcap_vert,fragmentShader:Rt.meshmatcap_frag},points:{uniforms:In([$e.points,$e.fog]),vertexShader:Rt.points_vert,fragmentShader:Rt.points_frag},dashed:{uniforms:In([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rt.linedashed_vert,fragmentShader:Rt.linedashed_frag},depth:{uniforms:In([$e.common,$e.displacementmap]),vertexShader:Rt.depth_vert,fragmentShader:Rt.depth_frag},normal:{uniforms:In([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:Rt.meshnormal_vert,fragmentShader:Rt.meshnormal_frag},sprite:{uniforms:In([$e.sprite,$e.fog]),vertexShader:Rt.sprite_vert,fragmentShader:Rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rt.background_vert,fragmentShader:Rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:Rt.backgroundCube_vert,fragmentShader:Rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rt.cube_vert,fragmentShader:Rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rt.equirect_vert,fragmentShader:Rt.equirect_frag},distance:{uniforms:In([$e.common,$e.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rt.distance_vert,fragmentShader:Rt.distance_frag},shadow:{uniforms:In([$e.lights,$e.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:Rt.shadow_vert,fragmentShader:Rt.shadow_frag}};Si.physical={uniforms:In([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag};const Qa={r:0,b:0,g:0},TM=new St,Vf=new Mt;Vf.set(-1,0,0,0,1,0,0,0,1);function AM(i,e,t,n,r,s){const o=new vt(0);let c=r===!0?0:1,h,d,f=null,m=0,_=null;function g(L){let U=L.isScene===!0?L.background:null;if(U&&U.isTexture){const I=L.backgroundBlurriness>0;U=e.get(U,I)}return U}function S(L){let U=!1;const I=g(L);I===null?y(o,c):I&&I.isColor&&(y(I,1),U=!0);const F=i.xr.getEnvironmentBlendMode();F==="additive"?t.buffers.color.setClear(0,0,0,1,s):F==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||U)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(L,U){const I=g(U);I&&I.isCubeTexture?(d===void 0&&(d=new Zn(new _s(1,1,1),new Nr({name:"BackgroundCubeMaterial",uniforms:ps(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(F,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),d.material.uniforms.envMap.value=I,d.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(TM.makeRotationFromEuler(U.backgroundRotation)).transpose(),I.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(Vf),d.material.toneMapped=Nt.getTransfer(I.colorSpace)!==Xt,(f!==I||m!==I.version||_!==i.toneMapping)&&(d.material.needsUpdate=!0,f=I,m=I.version,_=i.toneMapping),d.layers.enableAll(),L.unshift(d,d.geometry,d.material,0,0,null)):I&&I.isTexture&&(h===void 0&&(h=new Zn(new gs(2,2),new Nr({name:"BackgroundMaterial",uniforms:ps(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:cr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=I,h.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,h.material.toneMapped=Nt.getTransfer(I.colorSpace)!==Xt,I.matrixAutoUpdate===!0&&I.updateMatrix(),h.material.uniforms.uvTransform.value.copy(I.matrix),(f!==I||m!==I.version||_!==i.toneMapping)&&(h.material.needsUpdate=!0,f=I,m=I.version,_=i.toneMapping),h.layers.enableAll(),L.unshift(h,h.geometry,h.material,0,0,null))}function y(L,U){L.getRGB(Qa,Of(i)),t.buffers.color.setClear(Qa.r,Qa.g,Qa.b,U,s)}function b(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(L,U=1){o.set(L),c=U,y(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(L){c=L,y(o,c)},render:S,addToRenderList:T,dispose:b}}function RM(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=_(null);let s=r,o=!1;function c(q,Y,ie,B,te){let le=!1;const re=m(q,B,ie,Y);s!==re&&(s=re,d(s.object)),le=g(q,B,ie,te),le&&S(q,B,ie,te),te!==null&&e.update(te,i.ELEMENT_ARRAY_BUFFER),(le||o)&&(o=!1,I(q,Y,ie,B),te!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(te).buffer))}function h(){return i.createVertexArray()}function d(q){return i.bindVertexArray(q)}function f(q){return i.deleteVertexArray(q)}function m(q,Y,ie,B){const te=B.wireframe===!0;let le=n[Y.id];le===void 0&&(le={},n[Y.id]=le);const re=q.isInstancedMesh===!0?q.id:0;let Me=le[re];Me===void 0&&(Me={},le[re]=Me);let ue=Me[ie.id];ue===void 0&&(ue={},Me[ie.id]=ue);let pe=ue[te];return pe===void 0&&(pe=_(h()),ue[te]=pe),pe}function _(q){const Y=[],ie=[],B=[];for(let te=0;te<t;te++)Y[te]=0,ie[te]=0,B[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:ie,attributeDivisors:B,object:q,attributes:{},index:null}}function g(q,Y,ie,B){const te=s.attributes,le=Y.attributes;let re=0;const Me=ie.getAttributes();for(const ue in Me)if(Me[ue].location>=0){const ye=te[ue];let Ye=le[ue];if(Ye===void 0&&(ue==="instanceMatrix"&&q.instanceMatrix&&(Ye=q.instanceMatrix),ue==="instanceColor"&&q.instanceColor&&(Ye=q.instanceColor)),ye===void 0||ye.attribute!==Ye||Ye&&ye.data!==Ye.data)return!0;re++}return s.attributesNum!==re||s.index!==B}function S(q,Y,ie,B){const te={},le=Y.attributes;let re=0;const Me=ie.getAttributes();for(const ue in Me)if(Me[ue].location>=0){let ye=le[ue];ye===void 0&&(ue==="instanceMatrix"&&q.instanceMatrix&&(ye=q.instanceMatrix),ue==="instanceColor"&&q.instanceColor&&(ye=q.instanceColor));const Ye={};Ye.attribute=ye,ye&&ye.data&&(Ye.data=ye.data),te[ue]=Ye,re++}s.attributes=te,s.attributesNum=re,s.index=B}function T(){const q=s.newAttributes;for(let Y=0,ie=q.length;Y<ie;Y++)q[Y]=0}function y(q){b(q,0)}function b(q,Y){const ie=s.newAttributes,B=s.enabledAttributes,te=s.attributeDivisors;ie[q]=1,B[q]===0&&(i.enableVertexAttribArray(q),B[q]=1),te[q]!==Y&&(i.vertexAttribDivisor(q,Y),te[q]=Y)}function L(){const q=s.newAttributes,Y=s.enabledAttributes;for(let ie=0,B=Y.length;ie<B;ie++)Y[ie]!==q[ie]&&(i.disableVertexAttribArray(ie),Y[ie]=0)}function U(q,Y,ie,B,te,le,re){re===!0?i.vertexAttribIPointer(q,Y,ie,te,le):i.vertexAttribPointer(q,Y,ie,B,te,le)}function I(q,Y,ie,B){T();const te=B.attributes,le=ie.getAttributes(),re=Y.defaultAttributeValues;for(const Me in le){const ue=le[Me];if(ue.location>=0){let pe=te[Me];if(pe===void 0&&(Me==="instanceMatrix"&&q.instanceMatrix&&(pe=q.instanceMatrix),Me==="instanceColor"&&q.instanceColor&&(pe=q.instanceColor)),pe!==void 0){const ye=pe.normalized,Ye=pe.itemSize,it=e.get(pe);if(it===void 0)continue;const ee=it.buffer,Se=it.type,Be=it.bytesPerElement,Je=Se===i.INT||Se===i.UNSIGNED_INT||pe.gpuType===Bc;if(pe.isInterleavedBufferAttribute){const oe=pe.data,Pe=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,Ft=pe.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let lt=0;lt<ue.locationSize;lt++)b(ue.location+lt,oe.meshPerAttribute);q.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let lt=0;lt<ue.locationSize;lt++)y(ue.location+lt);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let lt=0;lt<ue.locationSize;lt++)U(ue.location+lt,Ye/ue.locationSize,Se,ye,Pe*Be,(Ft+Ye/ue.locationSize*lt)*Be,Je)}else{if(pe.isInstancedBufferAttribute){for(let oe=0;oe<ue.locationSize;oe++)b(ue.location+oe,pe.meshPerAttribute);q.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let oe=0;oe<ue.locationSize;oe++)y(ue.location+oe);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let oe=0;oe<ue.locationSize;oe++)U(ue.location+oe,Ye/ue.locationSize,Se,ye,Ye*Be,Ye/ue.locationSize*oe*Be,Je)}}else if(re!==void 0){const ye=re[Me];if(ye!==void 0)switch(ye.length){case 2:i.vertexAttrib2fv(ue.location,ye);break;case 3:i.vertexAttrib3fv(ue.location,ye);break;case 4:i.vertexAttrib4fv(ue.location,ye);break;default:i.vertexAttrib1fv(ue.location,ye)}}}}L()}function F(){G();for(const q in n){const Y=n[q];for(const ie in Y){const B=Y[ie];for(const te in B){const le=B[te];for(const re in le)f(le[re].object),delete le[re];delete B[te]}}delete n[q]}}function R(q){if(n[q.id]===void 0)return;const Y=n[q.id];for(const ie in Y){const B=Y[ie];for(const te in B){const le=B[te];for(const re in le)f(le[re].object),delete le[re];delete B[te]}}delete n[q.id]}function E(q){for(const Y in n){const ie=n[Y];for(const B in ie){const te=ie[B];if(te[q.id]===void 0)continue;const le=te[q.id];for(const re in le)f(le[re].object),delete le[re];delete te[q.id]}}}function D(q){for(const Y in n){const ie=n[Y],B=q.isInstancedMesh===!0?q.id:0,te=ie[B];if(te!==void 0){for(const le in te){const re=te[le];for(const Me in re)f(re[Me].object),delete re[Me];delete te[le]}delete ie[B],Object.keys(ie).length===0&&delete n[Y]}}}function G(){N(),o=!0,s!==r&&(s=r,d(s.object))}function N(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:G,resetDefaultState:N,dispose:F,releaseStatesOfGeometry:R,releaseStatesOfObject:D,releaseStatesOfProgram:E,initAttributes:T,enableAttribute:y,disableUnusedAttributes:L}}function CM(i,e,t){let n;function r(h){n=h}function s(h,d){i.drawArrays(n,h,d),t.update(d,n,1)}function o(h,d,f){f!==0&&(i.drawArraysInstanced(n,h,d,f),t.update(d,n,f))}function c(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,d,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];t.update(_,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=c}function PM(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==ci&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(E){const D=E===Ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==qn&&E!==ti&&!D&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const f=h(d);f!==d&&(ft("WebGLRenderer:",d,"not supported, using",f,"instead."),d=f);const m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),_=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),b=i.getParameter(i.MAX_VERTEX_ATTRIBS),L=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),U=i.getParameter(i.MAX_VARYING_VECTORS),I=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:c,precision:d,logarithmicDepthBuffer:_,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:S,maxTextureSize:T,maxCubemapSize:y,maxAttributes:b,maxVertexUniforms:L,maxVaryings:U,maxFragmentUniforms:I,maxSamples:F,samples:R}}function LM(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new Vi,c=new Mt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(m,_){const g=m.length!==0||_||n!==0||r;return r=_,n=m.length,g},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,_){t=f(m,_,0)},this.setState=function(m,_,g){const S=m.clippingPlanes,T=m.clipIntersection,y=m.clipShadows,b=i.get(m);if(!r||S===null||S.length===0||s&&!y)s?f(null):d();else{const L=s?0:n,U=L*4;let I=b.clippingState||null;h.value=I,I=f(S,_,U,g);for(let F=0;F!==U;++F)I[F]=t[F];b.clippingState=I,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=L}};function d(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(m,_,g,S){const T=m!==null?m.length:0;let y=null;if(T!==0){if(y=h.value,S!==!0||y===null){const b=g+T*4,L=_.matrixWorldInverse;c.getNormalMatrix(L),(y===null||y.length<b)&&(y=new Float32Array(b));for(let U=0,I=g;U!==T;++U,I+=4)o.copy(m[U]).applyMatrix4(L,c),o.normal.toArray(y,I),y[I+3]=o.constant}h.value=y,h.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,y}}class ou extends di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Nf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _s(5,5,5),s=new Nr({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wn,blending:rs});s.uniforms.tEquirect.value=t;const o=new Zn(r,s),c=t.minFilter;return t.minFilter===wi&&(t.minFilter=Mn),new wc(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}const cd=256,IM=3,DM=20,Wf=256,Xf=16,NM=3,FM=new K,UM=new vt;class Ao{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new wc(1,10,null),this._boxMesh=new Zn(new _s(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:c=FM}=s,h=this._renderer;this._setSize(o);const d=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const m=h.autoClear,_=h.autoClearColor,g=h.autoClearDepth,S=h.autoClearStencil,T=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,T===null&&(e.background=h.getClearColor(UM));const y=new wc(n,r,f);return y.position.copy(c),y.update(h,e),h.autoClear=m,h.autoClearColor=_,h.autoClearDepth=g,h.autoClearStencil=S,e.background=T,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(d,t)),this._applyPMREM(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cd,wf(e))}_fromTexture(e,t){e.mapping===cs||e.mapping===ta?this._setSize(e.image.length===0?cd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=ud(e,!1,!1),n=Math.log2(e)-IM;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ud(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===cs||e.mapping===ta?(this._cubemapMaterial===null&&(this._cubemapMaterial=dd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=OM(),this._integrationMaterial=kM());const t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Xf);for(let o=0;o<=n;o++){const c=Ao.lodToRoughness(o,n);if(o>n-NM)s.roughness.value=c,this._renderCube(e,o,this._integrationMaterial);else{const h=c>0?Math.log2(t)+.5*Math.log2(6/(Wf*Math.pow(c,4)))+.5:0;r.roughness.value=c,r.lodBias.value=h,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=BM());const n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}}function ud(i,e,t){return new ou(i,{minFilter:wi,generateMipmaps:e,type:Ci,colorSpace:$n,depthBuffer:t})}function fa(i,e,t){return new Nr({name:i,uniforms:e,vertexShader:Rt.cube_vert,fragmentShader:t,side:Wn,blending:rs,depthTest:!1,depthWrite:!1})}function OM(){return fa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wf}u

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
	`)}function kM(){return fa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xf}},`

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
	`)}function BM(){return fa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${DM}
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
	`)}function hd(){return fa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dd(){return fa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function zM(i){let e=new WeakMap,t=new WeakMap,n=null;function r(_,g=!1){return _==null?null:g?o(_):s(_)}function s(_){if(_&&_.isTexture){const g=_.mapping;if(g===Ko||g===$o)if(e.has(_)){const S=e.get(_).texture;return c(S,_.mapping)}else{const S=_.image;if(S&&S.height>0){const T=new ou(S.height);return T.fromEquirectangularTexture(i,_),e.set(_,T),_.addEventListener("dispose",d),c(T.texture,_.mapping)}else return null}}return _}function o(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const g=_.mapping,S=g===Ko||g===$o,T=g===cs||g===ta;if(S||T){let y=t.get(_);const b=y!==void 0?y.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==b)return n===null&&(n=new Ao(i)),y=S?n.fromEquirectangular(_,y):n.fromCubemap(_,y),y.texture.pmremVersion=_.pmremVersion,t.set(_,y),y.texture;if(y!==void 0)return y.texture;{const L=_.image;return S&&L&&L.height>0||T&&L&&h(L)?(n===null&&(n=new Ao(i)),y=S?n.fromEquirectangular(_):n.fromCubemap(_),y.texture.pmremVersion=_.pmremVersion,t.set(_,y),_.addEventListener("dispose",f),y.texture):null}}}return _}function c(_,g){return g===Ko?_.mapping=cs:g===$o&&(_.mapping=ta),_}function h(_){let g=0;const S=6;for(let T=0;T<S;T++)_[T]!==void 0&&g++;return g===S}function d(_){const g=_.target;g.removeEventListener("dispose",d);const S=e.get(g);S!==void 0&&(e.delete(g),S.dispose())}function f(_){const g=_.target;g.removeEventListener("dispose",f);const S=t.get(g);S!==void 0&&(t.delete(g),S.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:m}}function HM(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&ss("WebGLRenderer: "+n+" extension not supported."),r}}}function GM(i,e,t,n){const r={},s=new WeakMap,o=new FinalizationRegistry(S=>delete r[S]);function c(S){h(S.target)}function h(S){S.index!==null&&e.remove(S.index);for(const y in S.attributes)e.remove(S.attributes[y]);S.removeEventListener("dispose",c),delete r[S.id],o.unregister(S);const T=s.get(S);T&&(e.remove(T),s.delete(S)),n.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,t.memory.geometries--}function d(S,T){return r[T.id]!==void 0||(T.addEventListener("dispose",c),r[T.id]=new WeakRef(T),o.register(T,T.id,T),t.memory.geometries++),T}function f(S){const T=S.attributes;for(const y in T)e.update(T[y],i.ARRAY_BUFFER)}function m(S){const T=S.index,y=S.attributes.position;let b=0;if(y===void 0)return;const L=T!==null?T.array.length:y.array.length/3-1,U=y.count>=65535?Pf:Cf,I=new U(Math.ceil(L/3)*6,1),F=I.array;if(T!==null){const E=T.array;b=T.version;for(let D=0,G=0;D<L;D+=3){const N=E[D+0],q=E[D+1],Y=E[D+2];F[G++]=N,F[G++]=q,F[G++]=q,F[G++]=Y,F[G++]=Y,F[G++]=N}}else{b=y.version;for(let E=0,D=0;E<L;E+=3){const G=E+0,N=E+1,q=E+2;F[D++]=G,F[D++]=N,F[D++]=N,F[D++]=q,F[D++]=q,F[D++]=G}}I.version=b;const R=s.get(S);R&&e.remove(R),s.set(S,I)}function _(S){const T=s.get(S);if(T){const y=S.index;y!==null&&T.version<y.version&&m(S)}else m(S);return s.get(S)}function g(){for(const S in r){const T=r[S].deref();T!==void 0&&h(T)}}return{get:d,update:f,getWireframeAttribute:_,dispose:g}}function VM(i,e,t){let n;function r(m){n=m}let s,o;function c(m){s=m.type,o=m.bytesPerElement}function h(m,_){i.drawElements(n,_,s,m*o),t.update(_,n,1)}function d(m,_,g){g!==0&&(i.drawElementsInstanced(n,_,s,m*o,g),t.update(_,n,g))}function f(m,_,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,_,0,s,m,0,g);let T=0;for(let y=0;y<g;y++)T+=_[y];t.update(T,n,1)}this.setMode=r,this.setIndex=c,this.render=h,this.renderInstances=d,this.renderMultiDraw=f}function WM(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,c){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=c*(s/3);break;case i.LINES:t.lines+=c*(s/2);break;case i.LINE_STRIP:t.lines+=c*(s-1);break;case i.LINE_LOOP:t.lines+=c*s;break;case i.POINTS:t.points+=c*s;break;default:xt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function XM(i,e,t){const n=new WeakMap,r=new Kt;function s(o,c,h){const d=o.morphTargetInfluences,f=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,m=f!==void 0?f.length:0;let _=n.get(c);if(_===void 0||_.count!==m){let G=function(){E.dispose(),n.delete(c),c.removeEventListener("dispose",G)};_!==void 0&&_.texture.dispose();const g=c.morphAttributes.position!==void 0,S=c.morphAttributes.normal!==void 0,T=c.morphAttributes.color!==void 0,y=c.morphAttributes.position||[],b=c.morphAttributes.normal||[],L=c.morphAttributes.color||[];let U=0;g===!0&&(U=1),S===!0&&(U=2),T===!0&&(U=3);let I=c.attributes.position.count*U,F=1;I>e.maxTextureSize&&(F=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const R=new Float32Array(I*F*4*m),E=new Tf(R,I,F,m);E.type=ti,E.needsUpdate=!0;const D=U*4;for(let N=0;N<m;N++){const q=y[N],Y=b[N],ie=L[N],B=I*F*4*N;for(let te=0;te<q.count;te++){const le=te*D;g===!0&&(r.fromBufferAttribute(q,te),R[B+le+0]=r.x,R[B+le+1]=r.y,R[B+le+2]=r.z,R[B+le+3]=0),S===!0&&(r.fromBufferAttribute(Y,te),R[B+le+4]=r.x,R[B+le+5]=r.y,R[B+le+6]=r.z,R[B+le+7]=0),T===!0&&(r.fromBufferAttribute(ie,te),R[B+le+8]=r.x,R[B+le+9]=r.y,R[B+le+10]=r.z,R[B+le+11]=ie.itemSize===4?r.w:1)}}_={count:m,texture:E,size:new yt(I,F)},n.set(c,_),c.addEventListener("dispose",G)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let T=0;T<d.length;T++)g+=d[T];const S=c.morphTargetsRelative?1:1-g;h.getUniforms().setValue(i,"morphTargetBaseInfluence",S),h.getUniforms().setValue(i,"morphTargetInfluences",d)}h.getUniforms().setValue(i,"morphTargetsTexture",_.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}return{update:s}}function jM(i,e,t,n,r){let s=new WeakMap;function o(d){const f=r.render.frame,m=d.geometry,_=e.get(d,m);if(s.get(_)!==f&&(e.update(_),s.set(_,f)),d.isInstancedMesh&&(d.hasEventListener("dispose",h)===!1&&d.addEventListener("dispose",h),s.get(d)!==f&&(t.update(d.instanceMatrix,i.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,i.ARRAY_BUFFER),s.set(d,f))),d.isSkinnedMesh){const g=d.skeleton;s.get(g)!==f&&(g.update(),s.set(g,f))}return _}function c(){s=new WeakMap}function h(d){const f=d.target;f.removeEventListener("dispose",h),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:c}}const qM={[sf]:"LINEAR_TONE_MAPPING",[af]:"REINHARD_TONE_MAPPING",[of]:"CINEON_TONE_MAPPING",[kc]:"ACES_FILMIC_TONE_MAPPING",[cf]:"AGX_TONE_MAPPING",[uf]:"NEUTRAL_TONE_MAPPING",[lf]:"CUSTOM_TONE_MAPPING"};function YM(i,e,t,n,r,s){const o=new di(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let c=null,h=null,d=null;const f=new kn;f.setAttribute("position",new rn([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new rn([0,2,0,0,2,0],2));const m=new ob({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),_=new Zn(f,m),g=new da(-1,1,1,-1,0,1);let S=null,T=null,y=!1,b,L=null,U=[],I=!1;this.setSize=function(F,R){o.setSize(F,R),c!==null&&c.setSize(F,R),h!==null&&h.setSize(F,R);for(let E=0;E<U.length;E++){const D=U[E];D.setSize&&D.setSize(F,R)}},this.setEffects=function(F){U=F,I=U.length>0&&U[0].isRenderPass===!0;const R=o.width,E=o.height;U.length>0&&c===null&&(c=new di(R,E,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),h=new di(R,E,{type:Ci,depthBuffer:!1,stencilBuffer:!1}));const D=r===!0&&U.some(G=>G.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&d===null&&(d=new fs(R,E),s===!0&&(d.format=or,d.type=hs)),o.dispose(),o.depthTexture=D?d:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let G=0;G<U.length;G++){const N=U[G];N.setSize&&N.setSize(R,E),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(d)}},this.begin=function(F,R){if(y||F.toneMapping===ji&&U.length===0)return!1;if(L=R,R!==null){const E=R.width,D=R.height;(o.width!==E||o.height!==D)&&this.setSize(E,D)}return I===!1&&F.setRenderTarget(o),b=F.toneMapping,F.toneMapping=ji,!0},this.hasRenderPass=function(){return I},this.end=function(F,R){F.toneMapping=b,y=!0;let E=o,D=c;for(let G=0;G<U.length;G++){const N=U[G];N.enabled!==!1&&(N.render(F,D,E,R),N.needsSwap!==!1&&(E=D,D=D===c?h:c))}if(S!==F.outputColorSpace||T!==F.toneMapping){S=F.outputColorSpace,T=F.toneMapping,m.defines={},Nt.getTransfer(S)===Xt&&(m.defines.SRGB_TRANSFER="");const G=qM[T];G&&(m.defines[G]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=E.texture,F.setRenderTarget(L),F.render(_,g),L=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),f.dispose(),m.dispose()}}const jf=new vn,qf=new fs(1,1),Yf=new Ff(1),Kf=new Tf,$f=new Ly,Zf=new Nf,fd=[],pd=[],md=new Float32Array(16),_d=new Float32Array(9),gd=new Float32Array(4);function Ss(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=fd[r];if(s===void 0&&(s=new Float32Array(r),fd[r]=s),e!==0){n.toArray(s,0);for(let o=1,c=0;o!==e;++o)c+=t,i[o].toArray(s,c)}return s}function fn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function pn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Io(i,e){let t=pd[e];t===void 0&&(t=new Int32Array(e),pd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function KM(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $M(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2fv(this.addr,e),pn(t,e)}}function ZM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;i.uniform3fv(this.addr,e),pn(t,e)}}function JM(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4fv(this.addr,e),pn(t,e)}}function QM(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;gd.set(n),i.uniformMatrix2fv(this.addr,!1,gd),pn(t,n)}}function eE(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;_d.set(n),i.uniformMatrix3fv(this.addr,!1,_d),pn(t,n)}}function tE(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;md.set(n),i.uniformMatrix4fv(this.addr,!1,md),pn(t,n)}}function nE(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function iE(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2iv(this.addr,e),pn(t,e)}}function rE(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3iv(this.addr,e),pn(t,e)}}function sE(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4iv(this.addr,e),pn(t,e)}}function aE(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function oE(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2uiv(this.addr,e),pn(t,e)}}function lE(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3uiv(this.addr,e),pn(t,e)}}function cE(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4uiv(this.addr,e),pn(t,e)}}function Do(i){return i.version===0&&(i.compareFunction=Sf,i.needsUpdate=!0),i}function uE(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Do(qf):s=jf,t.setTexture2D(e||s,r)}function hE(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||$f,r)}function dE(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Do(Yf):s=Zf,t.setTextureCube(e||s,r)}function fE(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Kf,r)}function pE(i){switch(i){case 5126:return KM;case 35664:return $M;case 35665:return ZM;case 35666:return JM;case 35674:return QM;case 35675:return eE;case 35676:return tE;case 5124:case 35670:return nE;case 35667:case 35671:return iE;case 35668:case 35672:return rE;case 35669:case 35673:return sE;case 5125:return aE;case 36294:return oE;case 36295:return lE;case 36296:return cE;case 35678:case 36198:case 36298:case 36306:case 35682:return uE;case 35679:case 36299:case 36307:return hE;case 35680:case 36300:case 36308:case 36293:return dE;case 36289:case 36303:case 36311:case 36292:return fE}}function mE(i,e){i.uniform1fv(this.addr,e)}function _E(i,e){const t=Ss(e,this.size,2);i.uniform2fv(this.addr,t)}function gE(i,e){const t=Ss(e,this.size,3);i.uniform3fv(this.addr,t)}function vE(i,e){const t=Ss(e,this.size,4);i.uniform4fv(this.addr,t)}function yE(i,e){const t=Ss(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function bE(i,e){const t=Ss(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function xE(i,e){const t=Ss(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function SE(i,e){i.uniform1iv(this.addr,e)}function ME(i,e){i.uniform2iv(this.addr,e)}function EE(i,e){i.uniform3iv(this.addr,e)}function wE(i,e){i.uniform4iv(this.addr,e)}function TE(i,e){i.uniform1uiv(this.addr,e)}function AE(i,e){i.uniform2uiv(this.addr,e)}function RE(i,e){i.uniform3uiv(this.addr,e)}function CE(i,e){i.uniform4uiv(this.addr,e)}function PE(i,e,t){const n=this.cache,r=e.length,s=Io(t,r);fn(n,s)||(i.uniform1iv(this.addr,s),pn(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Do(qf):o=jf;for(let c=0;c!==r;++c)t.setTexture2D(e[c]||o,s[c])}function LE(i,e,t){const n=this.cache,r=e.length,s=Io(t,r);fn(n,s)||(i.uniform1iv(this.addr,s),pn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||$f,s[o])}function IE(i,e,t){const n=this.cache,r=e.length,s=Io(t,r);fn(n,s)||(i.uniform1iv(this.addr,s),pn(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Do(Yf):o=Zf;for(let c=0;c!==r;++c)t.setTextureCube(e[c]||o,s[c])}function DE(i,e,t){const n=this.cache,r=e.length,s=Io(t,r);fn(n,s)||(i.uniform1iv(this.addr,s),pn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Kf,s[o])}function NE(i){switch(i){case 5126:return mE;case 35664:return _E;case 35665:return gE;case 35666:return vE;case 35674:return yE;case 35675:return bE;case 35676:return xE;case 5124:case 35670:return SE;case 35667:case 35671:return ME;case 35668:case 35672:return EE;case 35669:case 35673:return wE;case 5125:return TE;case 36294:return AE;case 36295:return RE;case 36296:return CE;case 35678:case 36198:case 36298:case 36306:case 35682:return PE;case 35679:case 36299:case 36307:return LE;case 35680:case 36300:case 36308:case 36293:return IE;case 36289:case 36303:case 36311:case 36292:return DE}}class FE{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pE(t.type)}}class UE{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=NE(t.type)}}class OE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const c=r[s];c.setValue(e,t[c.id],n)}}}const El=/(\w+)(\])?(\[|\.)?/g;function vd(i,e){i.seq.push(e),i.map[e.id]=e}function kE(i,e,t){const n=i.name,r=n.length;for(El.lastIndex=0;;){const s=El.exec(n),o=El.lastIndex;let c=s[1];const h=s[2]==="]",d=s[3];if(h&&(c=c|0),d===void 0||d==="["&&o+2===r){vd(t,d===void 0?new FE(c,i,e):new UE(c,i,e));break}else{let m=t.map[c];m===void 0&&(m=new OE(c),vd(t,m)),t=m}}}class ho{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const c=e.getActiveUniform(t,o),h=e.getUniformLocation(t,c.name);kE(c,h,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const c=t[s],h=n[c.id];h.needsUpdate!==!1&&c.setValue(e,h.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function yd(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const BE=37297;let zE=0;function HE(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const c=o+1;n.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return n.join(`
`)}const bd=new Mt;function GE(i){Nt._getMatrix(bd,Nt.workingColorSpace,i);const e=`mat3( ${bd.elements.map(t=>t.toFixed(4))} )`;switch(Nt.getTransfer(i)){case bo:return[e,"LinearTransferOETF"];case Xt:return[e,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function xd(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const c=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+HE(i.getShaderSource(e),c)}else return s}function VE(i,e){const t=GE(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const WE={[sf]:"Linear",[af]:"Reinhard",[of]:"Cineon",[kc]:"ACESFilmic",[cf]:"AgX",[uf]:"Neutral",[lf]:"Custom"};function XE(i,e){const t=WE[e];return t===void 0?(ft("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const eo=new K;function jE(){Nt.getLuminanceCoefficients(eo);const i=eo.x.toFixed(4),e=eo.y.toFixed(4),t=eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function YE(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function KE(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let c=1;s.type===i.FLOAT_MAT2&&(c=2),s.type===i.FLOAT_MAT3&&(c=3),s.type===i.FLOAT_MAT4&&(c=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:c}}return t}function qs(i){return i!==""}function Sd(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Md(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const $E=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tc(i){return i.replace($E,ZE)}function ZE(i,e){const t=Rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Tc(t)}const JE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ed(i){return i.replace(JE,QE)}function QE(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function wd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const e2={[Ks]:"SHADOWMAP_TYPE_PCF",[Ws]:"SHADOWMAP_TYPE_VSM"};function t2(i){return e2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const n2={[ta]:"ENVMAP_MODE_REFRACTION"};function i2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":n2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const r2={[rf]:"ENVMAP_BLENDING_MULTIPLY",[q1]:"ENVMAP_BLENDING_MIX",[Y1]:"ENVMAP_BLENDING_ADD"};function s2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":r2[i.combine]||"ENVMAP_BLENDING_NONE"}function a2(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,c=t.fragmentShader;const h=t2(t),d=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=i2(t),m=s2(t),_=qE(t),g=YE(s),S=r.createProgram();let T,y,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qs).join(`
`),T.length>0&&(T+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qs).join(`
`),y.length>0&&(y+=`
`)):(T=[wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),y=[wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?Rt.tonemapping_pars_fragment:"",t.toneMapping!==ji?XE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Rt.colorspace_pars_fragment,VE("linearToOutputTexel",t.outputColorSpace),jE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qs).join(`
`)),o=Tc(o),o=Sd(o,t),o=Md(o,t),c=Tc(c),c=Sd(c,t),c=Md(c,t),o=Ed(o),c=Ed(c),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,T=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,y=["#define varying in",t.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const L=b+T+o,U=b+y+c,I=yd(r,r.VERTEX_SHADER,L),F=yd(r,r.FRAGMENT_SHADER,U);r.attachShader(S,I),r.attachShader(S,F),t.index0AttributeName!==void 0?r.bindAttribLocation(S,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function R(N){if(i.debug.checkShaderErrors){const q=r.getProgramInfoLog(S)||"",Y=r.getShaderInfoLog(I)||"",ie=r.getShaderInfoLog(F)||"",B=q.trim(),te=Y.trim(),le=ie.trim();let re=!0,Me=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(re=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,S,I,F);else{const ue=xd(r,I,"vertex"),pe=xd(r,F,"fragment");xt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+B+`
`+ue+`
`+pe)}else B!==""?ft("WebGLProgram: Program Info Log:",B):(te===""||le==="")&&(Me=!1);Me&&(N.diagnostics={runnable:re,programLog:B,vertexShader:{log:te,prefix:T},fragmentShader:{log:le,prefix:y}})}r.deleteShader(I),r.deleteShader(F),E=new ho(r,S),D=KE(r,S)}let E;this.getUniforms=function(){return E===void 0&&R(this),E};let D;this.getAttributes=function(){return D===void 0&&R(this),D};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=r.getProgramParameter(S,BE)),G},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zE++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=I,this.fragmentShader=F,this}let o2=0;class l2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new c2(e),t.set(e,n)),n}}class c2{constructor(e){this.id=o2++,this.code=e,this.usedTimes=0}}function u2(i){return i===Dr||i===vo||i===yo}function h2(i,e,t,n,r,s){const o=new Af,c=new l2,h=new Set,d=[],f=new Map,m=n.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return h.add(E),E===0?"uv":`uv${E}`}function S(E,D,G,N,q,Y){const ie=N.fog,B=q.geometry,te=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?N.environment:null,le=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,re=e.get(E.envMap||te,le),Me=_[E.type];let ue=n.precision;E.precision!==null&&(ue=n.getMaxPrecision(E.precision),ue!==E.precision&&ft("WebGLProgram.getParameters:",E.precision,"not supported, using",ue,"instead."));const pe=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ye=pe!==void 0?pe.length:0;let Ye=0;B.morphAttributes.position!==void 0&&(Ye=1),B.morphAttributes.normal!==void 0&&(Ye=2),B.morphAttributes.color!==void 0&&(Ye=3);let it,ee,Se,Be;if(Me){const je=Si[Me];it=je.vertexShader,ee=je.fragmentShader}else{it=E.vertexShader,ee=E.fragmentShader;const je=c.getVertexShaderStage(E),wt=c.getFragmentShaderStage(E);c.update(E,je,wt),Se=je.id,Be=wt.id}const Je=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),Pe=q.isInstancedMesh===!0,Ft=q.isBatchedMesh===!0,lt=!!E.map,ce=!!E.matcap,Ee=!!re,he=Ee&&re.isPMREMTexture===!0,Qe=!!E.aoMap,Xe=!!E.lightMap,et=!!E.bumpMap&&E.wireframe===!1,_e=!!E.normalMap,rt=!!E.displacementMap,gt=!!E.emissiveMap,Et=!!E.metalnessMap,Ke=!!E.roughnessMap,at=E.anisotropy>0,X=E.clearcoat>0,ht=E.diffuseRoughness>0,ot=E.dispersion>0,It=E.retroreflectivity>0,ze=E.iridescence>0,Gt=E.sheen>0,ut=E.transmission>0,mt=at&&!!E.anisotropyMap,O=X&&!!E.clearcoatMap,C=X&&!!E.clearcoatNormalMap,se=X&&!!E.clearcoatRoughnessMap,Re=ht&&!!E.diffuseRoughnessMap,be=ze&&!!E.iridescenceMap,Oe=ze&&!!E.iridescenceThicknessMap,Ve=Gt&&!!E.sheenColorMap,me=Gt&&!!E.sheenRoughnessMap,ge=!!E.specularMap,Ue=!!E.specularColorMap,V=!!E.specularIntensityMap,W=ut&&!!E.transmissionMap,H=ut&&!!E.thicknessMap,Le=!!E.gradientMap,Ie=!!E.alphaMap,De=E.alphaTest>0,tt=!!E.alphaHash,_t=!!E.extensions;let Te=ji;E.toneMapped&&(Je===null||Je.isXRRenderTarget===!0)&&(Te=i.toneMapping);const qe=he?re.isCompressedCubeTexture?re.image[0].mipmaps:re.mipmaps:null,bt={shaderID:Me,shaderType:E.type,shaderName:E.name,vertexShader:it,fragmentShader:ee,defines:E.defines,customVertexShaderID:Se,customFragmentShaderID:Be,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:ue,batching:Ft,batchingColor:Ft&&q._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&q.instanceColor!==null,instancingMorph:Pe&&q.morphTexture!==null,outputColorSpace:Je===null?i.outputColorSpace:Je.isXRRenderTarget===!0?Je.texture.colorSpace:Nt.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:lt,matcap:ce,envMap:Ee,envMapMode:Ee&&re.mapping,envMapPMREM:he,envMapMaxLod:he?qe.length-1:null,envMapSize:he?qe[0].width:null,aoMap:Qe,lightMap:Xe,bumpMap:et,normalMap:_e,displacementMap:rt,emissiveMap:gt,normalMapObjectSpace:_e&&E.normalMapType===Q1,normalMapTangentSpace:_e&&E.normalMapType===Sc,packedNormalMap:_e&&E.normalMapType===Sc&&u2(E.normalMap.format),metalnessMap:Et,roughnessMap:Ke,anisotropy:at,anisotropyMap:mt,clearcoat:X,clearcoatMap:O,clearcoatNormalMap:C,clearcoatRoughnessMap:se,diffuseRoughness:ht,diffuseRoughnessMap:Re,dispersion:ot,retroreflection:It,iridescence:ze,iridescenceMap:be,iridescenceThicknessMap:Oe,sheen:Gt,sheenColorMap:Ve,sheenRoughnessMap:me,specularMap:ge,specularColorMap:Ue,specularIntensityMap:V,transmission:ut,transmissionMap:W,thicknessMap:H,gradientMap:Le,opaque:E.transparent===!1&&E.blending===$s&&E.alphaToCoverage===!1,alphaMap:Ie,alphaTest:De,alphaHash:tt,combine:E.combine,mapUv:lt&&g(E.map.channel),aoMapUv:Qe&&g(E.aoMap.channel),lightMapUv:Xe&&g(E.lightMap.channel),bumpMapUv:et&&g(E.bumpMap.channel),normalMapUv:_e&&g(E.normalMap.channel),displacementMapUv:rt&&g(E.displacementMap.channel),emissiveMapUv:gt&&g(E.emissiveMap.channel),metalnessMapUv:Et&&g(E.metalnessMap.channel),roughnessMapUv:Ke&&g(E.roughnessMap.channel),anisotropyMapUv:mt&&g(E.anisotropyMap.channel),clearcoatMapUv:O&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:C&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&g(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Re&&g(E.diffuseRoughnessMap.channel),iridescenceMapUv:be&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:me&&g(E.sheenRoughnessMap.channel),specularMapUv:ge&&g(E.specularMap.channel),specularColorMapUv:Ue&&g(E.specularColorMap.channel),specularIntensityMapUv:V&&g(E.specularIntensityMap.channel),transmissionMapUv:W&&g(E.transmissionMap.channel),thicknessMapUv:H&&g(E.thicknessMap.channel),alphaMapUv:Ie&&g(E.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(_e||at),vertexNormals:!!B.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!B.attributes.uv&&(lt||Ie),fog:!!ie,useFog:E.fog===!0,fogExp2:!!ie&&ie.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||B.attributes.normal===void 0&&_e===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:oe,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ye,numSunLights:D.sun.length,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numSunLightShadows:D.sunShadowMap.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numLightProbeGrids:Y.filter(je=>je.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:Te,decodeVideoTexture:lt&&E.map.isVideoTexture===!0&&Nt.getTransfer(E.map.colorSpace)===Xt,decodeVideoTextureEmissive:gt&&E.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(E.emissiveMap.colorSpace)===Xt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Vn,flipSided:E.side===Wn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:_t&&E.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&E.extensions.multiDraw===!0||Ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return bt.vertexUv1s=h.has(1),bt.vertexUv2s=h.has(2),bt.vertexUv3s=h.has(3),h.clear(),bt}function T(E){const D=[];if(E.shaderID?D.push(E.shaderID):(D.push(E.customVertexShaderID),D.push(E.customFragmentShaderID)),E.defines!==void 0)for(const G in E.defines)D.push(G),D.push(E.defines[G]);return E.isRawShaderMaterial===!1&&(y(D,E),b(D,E),D.push(i.outputColorSpace)),D.push(E.customProgramCacheKey),D.join()}function y(E,D){E.push(D.precision),E.push(D.outputColorSpace),E.push(D.envMapMode),E.push(D.envMapPMREM),E.push(D.envMapMaxLod),E.push(D.envMapSize),E.push(D.mapUv),E.push(D.alphaMapUv),E.push(D.lightMapUv),E.push(D.aoMapUv),E.push(D.bumpMapUv),E.push(D.normalMapUv),E.push(D.displacementMapUv),E.push(D.emissiveMapUv),E.push(D.metalnessMapUv),E.push(D.roughnessMapUv),E.push(D.anisotropyMapUv),E.push(D.clearcoatMapUv),E.push(D.clearcoatNormalMapUv),E.push(D.clearcoatRoughnessMapUv),E.push(D.diffuseRoughnessMapUv),E.push(D.iridescenceMapUv),E.push(D.iridescenceThicknessMapUv),E.push(D.sheenColorMapUv),E.push(D.sheenRoughnessMapUv),E.push(D.specularMapUv),E.push(D.specularColorMapUv),E.push(D.specularIntensityMapUv),E.push(D.transmissionMapUv),E.push(D.thicknessMapUv),E.push(D.combine),E.push(D.fogExp2),E.push(D.sizeAttenuation),E.push(D.morphTargetsCount),E.push(D.numSunLights),E.push(D.numDirLights),E.push(D.numPointLights),E.push(D.numSpotLights),E.push(D.numSpotLightMaps),E.push(D.numHemiLights),E.push(D.numRectAreaLights),E.push(D.numSunLightShadows),E.push(D.numDirLightShadows),E.push(D.numPointLightShadows),E.push(D.numSpotLightShadows),E.push(D.numSpotLightShadowsWithMaps),E.push(D.numLightProbes),E.push(D.numLightProbeGrids),E.push(D.shadowMapType),E.push(D.toneMapping),E.push(D.numClippingPlanes),E.push(D.numClipIntersection),E.push(D.depthPacking)}function b(E,D){o.disableAll(),D.instancing&&o.enable(0),D.instancingColor&&o.enable(1),D.instancingMorph&&o.enable(2),D.matcap&&o.enable(3),D.envMap&&o.enable(4),D.normalMapObjectSpace&&o.enable(5),D.normalMapTangentSpace&&o.enable(6),D.clearcoat&&o.enable(7),D.iridescence&&o.enable(8),D.alphaTest&&o.enable(9),D.vertexColors&&o.enable(10),D.vertexAlphas&&o.enable(11),D.vertexUv1s&&o.enable(12),D.vertexUv2s&&o.enable(13),D.vertexUv3s&&o.enable(14),D.vertexTangents&&o.enable(15),D.anisotropy&&o.enable(16),D.alphaHash&&o.enable(17),D.batching&&o.enable(18),D.dispersion&&o.enable(19),D.retroreflection&&o.enable(24),D.diffuseRoughness&&o.enable(25),D.batchingColor&&o.enable(20),D.gradientMap&&o.enable(21),D.packedNormalMap&&o.enable(22),D.vertexNormals&&o.enable(23),E.push(o.mask),o.disableAll(),D.fog&&o.enable(0),D.useFog&&o.enable(1),D.flatShading&&o.enable(2),D.logarithmicDepthBuffer&&o.enable(3),D.reversedDepthBuffer&&o.enable(4),D.skinning&&o.enable(5),D.morphTargets&&o.enable(6),D.morphNormals&&o.enable(7),D.morphColors&&o.enable(8),D.premultipliedAlpha&&o.enable(9),D.shadowMapEnabled&&o.enable(10),D.doubleSided&&o.enable(11),D.flipSided&&o.enable(12),D.useDepthPacking&&o.enable(13),D.dithering&&o.enable(14),D.transmission&&o.enable(15),D.sheen&&o.enable(16),D.opaque&&o.enable(17),D.pointsUvs&&o.enable(18),D.decodeVideoTexture&&o.enable(19),D.decodeVideoTextureEmissive&&o.enable(20),D.alphaToCoverage&&o.enable(21),D.numLightProbeGrids>0&&o.enable(22),D.hasPositionAttribute&&o.enable(23),E.push(o.mask)}function L(E){const D=_[E.type];let G;if(D){const N=Si[D];G=rb.clone(N.uniforms)}else G=E.uniforms;return G}function U(E,D){let G=f.get(D);return G!==void 0?++G.usedTimes:(G=new a2(i,D,E,r),d.push(G),f.set(D,G)),G}function I(E){if(--E.usedTimes===0){const D=d.indexOf(E);d[D]=d[d.length-1],d.pop(),f.delete(E.cacheKey),E.destroy()}}function F(E){c.remove(E)}function R(){c.dispose()}return{getParameters:S,getProgramCacheKey:T,getUniforms:L,acquireProgram:U,releaseProgram:I,releaseShaderCache:F,programs:d,dispose:R}}function d2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let c=i.get(o);return c===void 0&&(c={},i.set(o,c)),c}function n(o){i.delete(o)}function r(o,c,h){i.get(o)[c]=h}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function f2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Td(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ad(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(_){let g=0;return _.isInstancedMesh&&(g+=2),_.isSkinnedMesh&&(g+=1),g}function c(_,g,S,T,y,b){let L=i[e];return L===void 0?(L={id:_.id,object:_,geometry:g,material:S,materialVariant:o(_),groupOrder:T,renderOrder:_.renderOrder,z:y,group:b},i[e]=L):(L.id=_.id,L.object=_,L.geometry=g,L.material=S,L.materialVariant=o(_),L.groupOrder=T,L.renderOrder=_.renderOrder,L.z=y,L.group=b),e++,L}function h(_,g,S,T,y,b,L){L.reversedDepth===!0&&(y=-y);const U=c(_,g,S,T,y,b);S.transmission>0?n.push(U):S.transparent===!0?r.push(U):t.push(U)}function d(_,g,S,T,y,b){const L=c(_,g,S,T,y,b);S.transmission>0?n.unshift(L):S.transparent===!0?r.unshift(L):t.unshift(L)}function f(_,g){t.length>1&&t.sort(_||f2),n.length>1&&n.sort(g||Td),r.length>1&&r.sort(g||Td)}function m(){for(let _=e,g=i.length;_<g;_++){const S=i[_];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:h,unshift:d,finish:m,sort:f}}function p2(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new Ad,i.set(n,[o])):r>=s.length?(o=new Ad,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function m2(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new K,color:new vt};break;case"SpotLight":t={position:new K,direction:new K,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new K,halfWidth:new K,halfHeight:new K};break}return i[e.id]=t,t}}}function _2(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let g2=0;function v2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function y2(i){const e=new m2,t=_2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new K);const r=new K,s=new St,o=new St;function c(d){let f=0,m=0,_=0;for(let Y=0;Y<9;Y++)n.probe[Y].set(0,0,0);let g=0,S=0,T=0,y=0,b=0,L=0,U=0,I=0,F=0,R=0,E=0,D=0,G=0,N=0;d.sort(v2);for(let Y=0,ie=d.length;Y<ie;Y++){const B=d[Y],te=B.color,le=B.intensity,re=B.distance;let Me=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===Dr?Me=B.shadow.map.texture:Me=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)f+=te.r*le,m+=te.g*le,_+=te.b*le;else if(B.isLightProbe){for(let ue=0;ue<9;ue++)n.probe[ue].addScaledVector(B.sh.coefficients[ue],le);N++}else if(B.isSunLight){const ue=e.get(B);if(ue.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const pe=B.shadow,ye=t.get(B);ye.shadowIntensity=pe.intensity,ye.shadowBias=pe.bias,ye.shadowNormalBias=pe.normalBias,ye.shadowRadius=pe.radius,ye.shadowMapSize.copy(pe.mapSize).multiply(pe.getFrameExtents()),n.sunShadow[S]=ye,n.sunShadowMap[S]=Me;const Ye=pe.getViewportCount();for(let it=0;it<Ye;it++)n.sunShadowMatrix[T+it]=pe.getMatrix(it),n.sunShadowCascade[T+it]=pe._cascadeData[it];T+=Ye,S++}n.sun[g]=ue,g++}else if(B.isDirectionalLight){const ue=e.get(B);if(ue.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const pe=B.shadow,ye=t.get(B);ye.shadowIntensity=pe.intensity,ye.shadowBias=pe.bias,ye.shadowNormalBias=pe.normalBias,ye.shadowRadius=pe.radius,ye.shadowMapSize=pe.mapSize,n.directionalShadow[y]=ye,n.directionalShadowMap[y]=Me,n.directionalShadowMatrix[y]=B.shadow.matrix,F++}n.directional[y]=ue,y++}else if(B.isSpotLight){const ue=e.get(B);ue.position.setFromMatrixPosition(B.matrixWorld),ue.color.copy(te).multiplyScalar(le),ue.distance=re,ue.coneCos=Math.cos(B.angle),ue.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),ue.decay=B.decay,n.spot[L]=ue;const pe=B.shadow;if(B.map&&(n.spotLightMap[D]=B.map,D++,pe.updateMatrices(B),B.castShadow&&G++),n.spotLightMatrix[L]=pe.matrix,B.castShadow){const ye=t.get(B);ye.shadowIntensity=pe.intensity,ye.shadowBias=pe.bias,ye.shadowNormalBias=pe.normalBias,ye.shadowRadius=pe.radius,ye.shadowMapSize=pe.mapSize,n.spotShadow[L]=ye,n.spotShadowMap[L]=Me,E++}L++}else if(B.isRectAreaLight){const ue=e.get(B);ue.color.copy(te).multiplyScalar(le),ue.halfWidth.set(B.width*.5,0,0),ue.halfHeight.set(0,B.height*.5,0),n.rectArea[U]=ue,U++}else if(B.isPointLight){const ue=e.get(B);if(ue.color.copy(B.color).multiplyScalar(B.intensity),ue.distance=B.distance,ue.decay=B.decay,B.castShadow){const pe=B.shadow,ye=t.get(B);ye.shadowIntensity=pe.intensity,ye.shadowBias=pe.bias,ye.shadowNormalBias=pe.normalBias,ye.shadowRadius=pe.radius,ye.shadowMapSize=pe.mapSize,ye.shadowCameraNear=pe.camera.near,ye.shadowCameraFar=pe.camera.far,n.pointShadow[b]=ye,n.pointShadowMap[b]=Me,n.pointShadowMatrix[b]=B.shadow.matrix,R++}n.point[b]=ue,b++}else if(B.isHemisphereLight){const ue=e.get(B);ue.skyColor.copy(B.color).multiplyScalar(le),ue.groundColor.copy(B.groundColor).multiplyScalar(le),n.hemi[I]=ue,I++}}U>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$e.LTC_FLOAT_1,n.rectAreaLTC2=$e.LTC_FLOAT_2):(n.rectAreaLTC1=$e.LTC_HALF_1,n.rectAreaLTC2=$e.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=m,n.ambient[2]=_;const q=n.hash;(q.sunLength!==g||q.directionalLength!==y||q.pointLength!==b||q.spotLength!==L||q.rectAreaLength!==U||q.hemiLength!==I||q.numSunShadows!==S||q.numDirectionalShadows!==F||q.numPointShadows!==R||q.numSpotShadows!==E||q.numSpotMaps!==D||q.numLightProbes!==N)&&(n.sun.length=g,n.directional.length=y,n.spot.length=L,n.rectArea.length=U,n.point.length=b,n.hemi.length=I,n.sunShadow.length=S,n.sunShadowMap.length=S,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=F,n.directionalShadowMap.length=F,n.directionalShadowMatrix.length=F,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=E,n.spotShadowMap.length=E,n.spotLightMatrix.length=E+D-G,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=G,n.numLightProbes=N,q.sunLength=g,q.directionalLength=y,q.pointLength=b,q.spotLength=L,q.rectAreaLength=U,q.hemiLength=I,q.numSunShadows=S,q.numDirectionalShadows=F,q.numPointShadows=R,q.numSpotShadows=E,q.numSpotMaps=D,q.numLightProbes=N,n.version=g2++)}function h(d,f){let m=0,_=0,g=0,S=0,T=0,y=0;const b=f.matrixWorldInverse;for(let L=0,U=d.length;L<U;L++){const I=d[L];if(I.isSunLight){const F=n.sun[m];F.direction.setFromMatrixPosition(I.matrixWorld),F.direction.transformDirection(b),m++}else if(I.isDirectionalLight){const F=n.directional[_];F.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),F.direction.sub(r),F.direction.transformDirection(b),_++}else if(I.isSpotLight){const F=n.spot[S];F.position.setFromMatrixPosition(I.matrixWorld),F.position.applyMatrix4(b),F.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),F.direction.sub(r),F.direction.transformDirection(b),S++}else if(I.isRectAreaLight){const F=n.rectArea[T];F.position.setFromMatrixPosition(I.matrixWorld),F.position.applyMatrix4(b),o.identity(),s.copy(I.matrixWorld),s.premultiply(b),o.extractRotation(s),F.halfWidth.set(I.width*.5,0,0),F.halfHeight.set(0,I.height*.5,0),F.halfWidth.applyMatrix4(o),F.halfHeight.applyMatrix4(o),T++}else if(I.isPointLight){const F=n.point[g];F.position.setFromMatrixPosition(I.matrixWorld),F.position.applyMatrix4(b),g++}else if(I.isHemisphereLight){const F=n.hemi[y];F.direction.setFromMatrixPosition(I.matrixWorld),F.direction.transformDirection(b),y++}}}return{setup:c,setupView:h,state:n}}function Rd(i){const e=new y2(i),t=[],n=[],r=[];function s(m){f.camera=m,t.length=0,n.length=0,r.length=0}function o(m){m.isLightProbeGrid?r.push(m):t.push(m)}function c(m){n.push(m)}function h(){e.setup(t),r.sort((m,_)=>m.priority-_.priority||m.id-_.id)}function d(m){e.setupView(t,m)}const f={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:h,setupLightsView:d,pushLight:o,pushShadow:c}}function b2(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let c;return o===void 0?(c=new Rd(i),e.set(r,[c])):s>=o.length?(c=new Rd(i),o.push(c)):c=o[s],c}function n(){e=new WeakMap}return{get:t,dispose:n}}const x2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S2=`uniform sampler2D shadow_pass;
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
}`,M2=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],E2=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Cd=new St,ks=new K,wl=new K;function w2(i,e,t){let n=new oa;const r=new yt,s=new yt,o=new Kt,c=new lb,h=new cb,d={},f=t.maxTextureSize,m={[cr]:Wn,[Wn]:cr,[Vn]:Vn},_=new Nr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:x2,fragmentShader:S2}),g=_.clone();g.defines.HORIZONTAL_PASS=1;const S=new kn;S.setAttribute("position",new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Zn(S,_),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ks;let b=this.type;this.render=function(R,E,D){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||R.length===0)return;this.type===R1&&(ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ks);const G=i.getRenderTarget(),N=i.getActiveCubeFace(),q=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(rs),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const ie=b!==this.type;ie&&E.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(te=>te.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,te=R.length;B<te;B++){const le=R[B],re=le.shadow;if(re===void 0){ft("WebGLShadowMap:",le,"has no shadow.");continue}if(re.autoUpdate===!1&&re.needsUpdate===!1)continue;r.copy(re.mapSize);const Me=re.getFrameExtents();r.multiply(Me),s.copy(re.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/Me.x),r.x=s.x*Me.x,re.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/Me.y),r.y=s.y*Me.y,re.mapSize.y=s.y));const ue=i.state.buffers.depth.getReversed();if(re.camera._reversedDepth=ue,re.map===null||ie===!0){if(re.map!==null&&(re.map.depthTexture!==null&&(re.map.depthTexture.dispose(),re.map.depthTexture=null),re.map.dispose()),this.type===Ws){if(le.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}re.map=new di(r.x,r.y,{format:Dr,type:Ci,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),re.map.texture.name=le.name+".shadowMap",re.map.depthTexture=new fs(r.x,r.y,ti),re.map.depthTexture.name=le.name+".shadowMapDepth",re.map.depthTexture.format=ur,re.map.depthTexture.compareFunction=null,re.map.depthTexture.minFilter=dn,re.map.depthTexture.magFilter=dn}else le.isPointLight?(re.map=new ou(r.x),re.map.depthTexture=new Ff(r.x,Ri)):(re.map=new di(r.x,r.y),re.map.depthTexture=new fs(r.x,r.y,Ri)),re.map.depthTexture.name=le.name+".shadowMap",re.map.depthTexture.format=ur,this.type===Ks?(re.map.depthTexture.compareFunction=ue?xf:bf,re.map.depthTexture.minFilter=Mn,re.map.depthTexture.magFilter=Mn):(re.map.depthTexture.compareFunction=null,re.map.depthTexture.minFilter=dn,re.map.depthTexture.magFilter=dn);re.camera.updateProjectionMatrix()}re.map.isWebGLCubeRenderTarget!==!0&&(re.map.width!==r.x||re.map.height!==r.y)&&re.map.setSize(r.x,r.y);const pe=re.map.isWebGLCubeRenderTarget?6:re.getViewportCount();le.isPointLight!==!0&&re.updateMatrices(le,D);const ye=(re.camera.layers.mask&4294967294)!==0?re.camera.layers:D.layers;for(let Ye=0;Ye<pe;Ye++){const it=re.getCamera(Ye);if(le.isPointLight){const ee=re.camera,Se=re.matrix,Be=le.distance||ee.far;Be!==ee.far&&(ee.far=Be,ee.updateProjectionMatrix()),ks.setFromMatrixPosition(le.matrixWorld),ee.position.copy(ks),wl.copy(ee.position),wl.add(M2[Ye]),ee.up.copy(E2[Ye]),ee.lookAt(wl),ee.updateMatrixWorld(),Se.makeTranslation(-ks.x,-ks.y,-ks.z),Cd.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),re._frustum.setFromProjectionMatrix(Cd,ee.coordinateSystem,ee.reversedDepth)}if(re.map.isWebGLCubeRenderTarget)i.setRenderTarget(re.map,Ye),i.clear();else{Ye===0&&(i.setRenderTarget(re.map),i.clear());const ee=re.getViewport(Ye);o.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),Y.viewport(o)}n=re.getFrustum(Ye),I(E,D,it,le,ye,this.type)}re.isPointLightShadow!==!0&&this.type===Ws&&L(re,D),re.needsUpdate=!1}b=this.type,y.needsUpdate=!1,i.setRenderTarget(G,N,q)};function L(R,E){const D=e.update(T);_.defines.VSM_SAMPLES!==R.blurSamples&&(_.defines.VSM_SAMPLES=R.blurSamples,g.defines.VSM_SAMPLES=R.blurSamples,_.needsUpdate=!0,g.needsUpdate=!0),R.mapPass===null?R.mapPass=new di(r.x,r.y,{format:Dr,type:Ci}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),_.uniforms.shadow_pass.value=R.map.depthTexture,_.uniforms.resolution.value.set(R.map.width,R.map.height),_.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(E,null,D,_,T,null),g.uniforms.shadow_pass.value=R.mapPass.texture,g.uniforms.resolution.value.set(R.map.width,R.map.height),g.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(E,null,D,g,T,null)}function U(R,E,D,G){let N=null;const q=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(q!==void 0)N=q;else if(N=D.isPointLight===!0?h:c,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const Y=N.uuid,ie=E.uuid;let B=d[Y];B===void 0&&(B={},d[Y]=B);let te=B[ie];te===void 0&&(te=N.clone(),B[ie]=te,E.addEventListener("dispose",F)),N=te}if(N.visible=E.visible,N.wireframe=E.wireframe,G===Ws?N.side=E.shadowSide!==null?E.shadowSide:E.side:N.side=E.shadowSide!==null?E.shadowSide:m[E.side],N.alphaMap=E.alphaMap,N.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,N.map=E.map,N.clipShadows=E.clipShadows,N.clippingPlanes=E.clippingPlanes,N.clipIntersection=E.clipIntersection,N.displacementMap=E.displacementMap,N.displacementScale=E.displacementScale,N.displacementBias=E.displacementBias,N.wireframeLinewidth=E.wireframeLinewidth,N.linewidth=E.linewidth,D.isPointLight===!0&&N.isMeshDistanceMaterial===!0){const Y=i.properties.get(N);Y.light=D}return N}function I(R,E,D,G,N,q){if(R.visible===!1)return;if(R.layers.test(N)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&q===Ws)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);const B=e.update(R),te=R.material;if(Array.isArray(te)){const le=B.groups;for(let re=0,Me=le.length;re<Me;re++){const ue=le[re],pe=te[ue.materialIndex];if(pe&&pe.visible){const ye=U(R,pe,G,q);R.onBeforeShadow(i,R,E,D,B,ye,ue),i.renderBufferDirect(D,null,B,ye,R,ue),R.onAfterShadow(i,R,E,D,B,ye,ue)}}}else if(te.visible){const le=U(R,te,G,q);R.onBeforeShadow(i,R,E,D,B,le,null),i.renderBufferDirect(D,null,B,le,R,null),R.onAfterShadow(i,R,E,D,B,le,null)}}const ie=R.children;for(let B=0,te=ie.length;B<te;B++)I(ie[B],E,D,G,N,q)}function F(R){R.target.removeEventListener("dispose",F);for(const D in d){const G=d[D],N=R.target.uuid;N in G&&(G[N].dispose(),delete G[N])}}}function T2(i,e){function t(){let V=!1;const W=new Kt;let H=null;const Le=new Kt(0,0,0,0);return{setMask:function(Ie){H!==Ie&&!V&&(i.colorMask(Ie,Ie,Ie,Ie),H=Ie)},setLocked:function(Ie){V=Ie},setClear:function(Ie,De,tt,_t,Te){Te===!0&&(Ie*=_t,De*=_t,tt*=_t),W.set(Ie,De,tt,_t),Le.equals(W)===!1&&(i.clearColor(Ie,De,tt,_t),Le.copy(W))},reset:function(){V=!1,H=null,Le.set(-1,0,0,0)}}}function n(){let V=!1,W=!1,H=null,Le=null,Ie=null;return{setReversed:function(De){if(W!==De){const tt=e.get("EXT_clip_control");De?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),W=De;const _t=Ie;Ie=null,this.setClear(_t)}},getReversed:function(){return W},setTest:function(De){De?oe(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(De){H!==De&&!V&&(i.depthMask(De),H=De)},setFunc:function(De){if(W&&(De=uy[De]),Le!==De){switch(De){case kl:i.depthFunc(i.NEVER);break;case Bl:i.depthFunc(i.ALWAYS);break;case zl:i.depthFunc(i.LESS);break;case ea:i.depthFunc(i.LEQUAL);break;case Hl:i.depthFunc(i.EQUAL);break;case Gl:i.depthFunc(i.GEQUAL);break;case Vl:i.depthFunc(i.GREATER);break;case Wl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=De}},setLocked:function(De){V=De},setClear:function(De){Ie!==De&&(Ie=De,W&&(De=1-De),i.clearDepth(De))},reset:function(){V=!1,H=null,Le=null,Ie=null,W=!1}}}function r(){let V=!1,W=null,H=null,Le=null,Ie=null,De=null,tt=null,_t=null,Te=null;return{setTest:function(qe){V||(qe?oe(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(qe){W!==qe&&!V&&(i.stencilMask(qe),W=qe)},setFunc:function(qe,bt,je){(H!==qe||Le!==bt||Ie!==je)&&(i.stencilFunc(qe,bt,je),H=qe,Le=bt,Ie=je)},setOp:function(qe,bt,je){(De!==qe||tt!==bt||_t!==je)&&(i.stencilOp(qe,bt,je),De=qe,tt=bt,_t=je)},setLocked:function(qe){V=qe},setClear:function(qe){Te!==qe&&(i.clearStencil(qe),Te=qe)},reset:function(){V=!1,W=null,H=null,Le=null,Ie=null,De=null,tt=null,_t=null,Te=null}}}const s=new t,o=new n,c=new r;let h={};const d=new WeakMap;let f={},m={},_={},g=new WeakMap,S=[],T=null,y=!1,b=null,L=null,U=null,I=null,F=null,R=null,E=null,D=new vt(0,0,0),G=0,N=!1,q=null,Y=null,ie=null,B=null,te=null;const le=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let re=!1,Me=0;const ue=i.getParameter(i.VERSION);ue.indexOf("WebGL")!==-1?(Me=parseFloat(/^WebGL (\d)/.exec(ue)[1]),re=Me>=1):ue.indexOf("OpenGL ES")!==-1&&(Me=parseFloat(/^OpenGL ES (\d)/.exec(ue)[1]),re=Me>=2);let pe=null,ye={};const Ye=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),ee=new Kt().fromArray(Ye),Se=new Kt().fromArray(it);function Be(V,W,H,Le){const Ie=new Uint8Array(4),De=i.createTexture();i.bindTexture(V,De),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<H;tt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(W,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,Ie):i.texImage2D(W+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ie);return De}const Je={};Je[i.TEXTURE_2D]=Be(i.TEXTURE_2D,i.TEXTURE_2D,1),Je[i.TEXTURE_CUBE_MAP]=Be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Je[i.TEXTURE_2D_ARRAY]=Be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Je[i.TEXTURE_3D]=Be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),c.setClear(0),oe(i.DEPTH_TEST),o.setFunc(ea),et(!1),_e(hh),oe(i.CULL_FACE),Qe(rs);function oe(V){f[V]!==!0&&(i.enable(V),f[V]=!0)}function Pe(V){f[V]!==!1&&(i.disable(V),f[V]=!1)}function Ft(V,W){return _[V]!==W?(i.bindFramebuffer(V,W),_[V]=W,V===i.DRAW_FRAMEBUFFER&&(_[i.FRAMEBUFFER]=W),V===i.FRAMEBUFFER&&(_[i.DRAW_FRAMEBUFFER]=W),!0):!1}function lt(V,W){let H=S,Le=!1;if(V){H=g.get(W),H===void 0&&(H=[],g.set(W,H));const Ie=V.textures;if(H.length!==Ie.length||H[0]!==i.COLOR_ATTACHMENT0){for(let De=0,tt=Ie.length;De<tt;De++)H[De]=i.COLOR_ATTACHMENT0+De;H.length=Ie.length,Le=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,Le=!0);Le&&i.drawBuffers(H)}function ce(V){return T!==V?(i.useProgram(V),T=V,!0):!1}const Ee={[ts]:i.FUNC_ADD,[P1]:i.FUNC_SUBTRACT,[L1]:i.FUNC_REVERSE_SUBTRACT};Ee[I1]=i.MIN,Ee[D1]=i.MAX;const he={[N1]:i.ZERO,[F1]:i.ONE,[U1]:i.SRC_COLOR,[tf]:i.SRC_ALPHA,[G1]:i.SRC_ALPHA_SATURATE,[z1]:i.DST_COLOR,[k1]:i.DST_ALPHA,[O1]:i.ONE_MINUS_SRC_COLOR,[nf]:i.ONE_MINUS_SRC_ALPHA,[H1]:i.ONE_MINUS_DST_COLOR,[B1]:i.ONE_MINUS_DST_ALPHA,[V1]:i.CONSTANT_COLOR,[W1]:i.ONE_MINUS_CONSTANT_COLOR,[X1]:i.CONSTANT_ALPHA,[j1]:i.ONE_MINUS_CONSTANT_ALPHA};function Qe(V,W,H,Le,Ie,De,tt,_t,Te,qe){if(V===rs){y===!0&&(Pe(i.BLEND),y=!1);return}if(y===!1&&(oe(i.BLEND),y=!0),V!==C1){if(V!==b||qe!==N){if((L!==ts||F!==ts)&&(i.blendEquation(i.FUNC_ADD),L=ts,F=ts),qe)switch(V){case $s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dh:i.blendFunc(i.ONE,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:xt("WebGLState: Invalid blending: ",V);break}else switch(V){case $s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fh:xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ph:xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xt("WebGLState: Invalid blending: ",V);break}U=null,I=null,R=null,E=null,D.set(0,0,0),G=0,b=V,N=qe}return}Ie=Ie||W,De=De||H,tt=tt||Le,(W!==L||Ie!==F)&&(i.blendEquationSeparate(Ee[W],Ee[Ie]),L=W,F=Ie),(H!==U||Le!==I||De!==R||tt!==E)&&(i.blendFuncSeparate(he[H],he[Le],he[De],he[tt]),U=H,I=Le,R=De,E=tt),(_t.equals(D)===!1||Te!==G)&&(i.blendColor(_t.r,_t.g,_t.b,Te),D.copy(_t),G=Te),b=V,N=!1}function Xe(V,W){V.side===Vn?Pe(i.CULL_FACE):oe(i.CULL_FACE);let H=V.side===Wn;W&&(H=!H),et(H),V.blending===$s&&V.transparent===!1?Qe(rs):Qe(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);const Le=V.stencilWrite;c.setTest(Le),Le&&(c.setMask(V.stencilWriteMask),c.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),c.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),gt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(V){q!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),q=V)}function _e(V){V!==T1?(oe(i.CULL_FACE),V!==Y&&(V===hh?i.cullFace(i.BACK):V===A1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),Y=V}function rt(V){V!==ie&&(re&&i.lineWidth(V),ie=V)}function gt(V,W,H){V?(oe(i.POLYGON_OFFSET_FILL),(B!==W||te!==H)&&(B=W,te=H,o.getReversed()&&(W=-W,H=-H),i.polygonOffset(W,H))):Pe(i.POLYGON_OFFSET_FILL)}function Et(V){V?oe(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function Ke(V){V===void 0&&(V=i.TEXTURE0+le-1),pe!==V&&(i.activeTexture(V),pe=V)}function at(V,W,H){H===void 0&&(pe===null?H=i.TEXTURE0+le-1:H=pe);let Le=ye[H];Le===void 0&&(Le={type:void 0,texture:void 0},ye[H]=Le),(Le.type!==V||Le.texture!==W)&&(pe!==H&&(i.activeTexture(H),pe=H),i.bindTexture(V,W||Je[V]),Le.type=V,Le.texture=W)}function X(){const V=ye[pe];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ht(){try{i.compressedTexImage2D(...arguments)}catch(V){xt("WebGLState:",V)}}function ot(){try{i.compressedTexImage3D(...arguments)}catch(V){xt("WebGLState:",V)}}function It(){try{i.texSubImage2D(...arguments)}catch(V){xt("WebGLState:",V)}}function ze(){try{i.texSubImage3D(...arguments)}catch(V){xt("WebGLState:",V)}}function Gt(){try{i.compressedTexSubImage2D(...arguments)}catch(V){xt("WebGLState:",V)}}function ut(){try{i.compressedTexSubImage3D(...arguments)}catch(V){xt("WebGLState:",V)}}function mt(){try{i.texStorage2D(...arguments)}catch(V){xt("WebGLState:",V)}}function O(){try{i.texStorage3D(...arguments)}catch(V){xt("WebGLState:",V)}}function C(){try{i.texImage2D(...arguments)}catch(V){xt("WebGLState:",V)}}function se(){try{i.texImage3D(...arguments)}catch(V){xt("WebGLState:",V)}}function Re(V){return m[V]!==void 0?m[V]:i.getParameter(V)}function be(V,W){m[V]!==W&&(i.pixelStorei(V,W),m[V]=W)}function Oe(V){ee.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),ee.copy(V))}function Ve(V){Se.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Se.copy(V))}function me(V,W){let H=d.get(W);H===void 0&&(H=new WeakMap,d.set(W,H));let Le=H.get(V);Le===void 0&&(Le=i.getUniformBlockIndex(W,V.name),i.uniformBlockBinding(W,Le,Le),H.set(V,Le))}function ge(V,W,H){const Ie=d.get(W).get(V);h[Ie]!==H&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ie,H),h[Ie]=H)}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},m={},pe=null,ye={},_={},h={},g=new WeakMap,S=[],T=null,y=!1,b=null,L=null,U=null,I=null,F=null,R=null,E=null,D=new vt(0,0,0),G=0,N=!1,q=null,Y=null,ie=null,B=null,te=null,ee.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),c.reset()}return{buffers:{color:s,depth:o,stencil:c},enable:oe,disable:Pe,bindFramebuffer:Ft,drawBuffers:lt,useProgram:ce,setBlending:Qe,setMaterial:Xe,setFlipSided:et,setCullFace:_e,setLineWidth:rt,setPolygonOffset:gt,setScissorTest:Et,activeTexture:Ke,bindTexture:at,unbindTexture:X,compressedTexImage2D:ht,compressedTexImage3D:ot,texImage2D:C,texImage3D:se,pixelStorei:be,getParameter:Re,updateUBOMapping:me,uniformBlockBinding:ge,texStorage2D:mt,texStorage3D:O,texSubImage2D:It,texSubImage3D:ze,compressedTexSubImage2D:Gt,compressedTexSubImage3D:ut,scissor:Oe,viewport:Ve,reset:Ue}}function A2(i,e,t,n,r,s,o){const c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new yt,f=new WeakMap,m=new Set;let _;const g=new WeakMap,S=new Set,T=new FinalizationRegistry(O=>S.delete(O));let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(O,C){return y?new OffscreenCanvas(O,C):aa("canvas")}function L(O,C,se){let Re=1;const be=mt(O);if((be.width>se||be.height>se)&&(Re=se/Math.max(be.width,be.height)),Re<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const Oe=Math.floor(Re*be.width),Ve=Math.floor(Re*be.height);_===void 0&&(_=b(Oe,Ve));const me=C?b(Oe,Ve):_;return me.width=Oe,me.height=Ve,me.getContext("2d").drawImage(O,0,0,Oe,Ve),ft("WebGLRenderer: Texture has been resized from ("+be.width+"x"+be.height+") to ("+Oe+"x"+Ve+")."),me}else return"data"in O&&ft("WebGLRenderer: Image in DataTexture is too big ("+be.width+"x"+be.height+")."),O;return O}function U(O){return O.generateMipmaps}function I(O){i.generateMipmap(O)}function F(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(O,C,se,Re,be,Oe=!1){if(O!==null){if(i[O]!==void 0)return i[O];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Ve;Re&&(Ve=e.get("EXT_texture_norm16"),Ve||ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let me=C;if(C===i.RED&&(se===i.FLOAT&&(me=i.R32F),se===i.HALF_FLOAT&&(me=i.R16F),se===i.UNSIGNED_BYTE&&(me=i.R8),se===i.UNSIGNED_SHORT&&Ve&&(me=Ve.R16_EXT),se===i.SHORT&&Ve&&(me=Ve.R16_SNORM_EXT)),C===i.RED_INTEGER&&(se===i.UNSIGNED_BYTE&&(me=i.R8UI),se===i.UNSIGNED_SHORT&&(me=i.R16UI),se===i.UNSIGNED_INT&&(me=i.R32UI),se===i.BYTE&&(me=i.R8I),se===i.SHORT&&(me=i.R16I),se===i.INT&&(me=i.R32I)),C===i.RG&&(se===i.FLOAT&&(me=i.RG32F),se===i.HALF_FLOAT&&(me=i.RG16F),se===i.UNSIGNED_BYTE&&(me=i.RG8),se===i.UNSIGNED_SHORT&&Ve&&(me=Ve.RG16_EXT),se===i.SHORT&&Ve&&(me=Ve.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(se===i.UNSIGNED_BYTE&&(me=i.RG8UI),se===i.UNSIGNED_SHORT&&(me=i.RG16UI),se===i.UNSIGNED_INT&&(me=i.RG32UI),se===i.BYTE&&(me=i.RG8I),se===i.SHORT&&(me=i.RG16I),se===i.INT&&(me=i.RG32I)),C===i.RGB_INTEGER&&(se===i.UNSIGNED_BYTE&&(me=i.RGB8UI),se===i.UNSIGNED_SHORT&&(me=i.RGB16UI),se===i.UNSIGNED_INT&&(me=i.RGB32UI),se===i.BYTE&&(me=i.RGB8I),se===i.SHORT&&(me=i.RGB16I),se===i.INT&&(me=i.RGB32I)),C===i.RGBA_INTEGER&&(se===i.UNSIGNED_BYTE&&(me=i.RGBA8UI),se===i.UNSIGNED_SHORT&&(me=i.RGBA16UI),se===i.UNSIGNED_INT&&(me=i.RGBA32UI),se===i.BYTE&&(me=i.RGBA8I),se===i.SHORT&&(me=i.RGBA16I),se===i.INT&&(me=i.RGBA32I)),C===i.RGB&&(se===i.UNSIGNED_SHORT&&Ve&&(me=Ve.RGB16_EXT),se===i.SHORT&&Ve&&(me=Ve.RGB16_SNORM_EXT),se===i.UNSIGNED_INT_5_9_9_9_REV&&(me=i.RGB9_E5),se===i.UNSIGNED_INT_10F_11F_11F_REV&&(me=i.R11F_G11F_B10F)),C===i.RGBA){const ge=Oe?bo:Nt.getTransfer(be);se===i.FLOAT&&(me=i.RGBA32F),se===i.HALF_FLOAT&&(me=i.RGBA16F),se===i.UNSIGNED_BYTE&&(me=ge===Xt?i.SRGB8_ALPHA8:i.RGBA8),se===i.UNSIGNED_SHORT&&Ve&&(me=Ve.RGBA16_EXT),se===i.SHORT&&Ve&&(me=Ve.RGBA16_SNORM_EXT),se===i.UNSIGNED_SHORT_4_4_4_4&&(me=i.RGBA4),se===i.UNSIGNED_SHORT_5_5_5_1&&(me=i.RGB5_A1)}return(me===i.R16F||me===i.R32F||me===i.RG16F||me===i.RG32F||me===i.RGBA16F||me===i.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function E(O,C){let se;return O?C===null||C===Ri||C===hs?se=i.DEPTH24_STENCIL8:C===ti?se=i.DEPTH32F_STENCIL8:C===na&&(se=i.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ri||C===hs?se=i.DEPTH_COMPONENT24:C===ti?se=i.DEPTH_COMPONENT32F:C===na&&(se=i.DEPTH_COMPONENT16),se}function D(O,C){return U(O)===!0||O.isFramebufferTexture&&O.minFilter!==dn&&O.minFilter!==Mn?Math.log2(Math.max(C.width,C.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?C.mipmaps.length:1}function G(O){const C=new WeakRef(O);n.get(O).__ref=C,S.add(C),T.register(O,C,C)}function N(O){const C=n.get(O).__ref;C!==void 0&&(S.delete(C),T.unregister(C))}function q(O){ie(O.target)}function Y(O){B(O.target)}function ie(O){O.removeEventListener("dispose",q),N(O),le(O),O.isVideoTexture&&f.delete(O),O.isHTMLTexture&&m.delete(O)}function B(O){O.removeEventListener("dispose",Y),N(O),Me(O)}function te(){for(const O of S){const C=O.deref();C!==void 0&&(C.isRenderTarget===!0?B(C):ie(C))}S.clear(),m.clear()}function le(O){const C=n.get(O);if(C.__webglInit===void 0)return;const se=O.source,Re=g.get(se);if(Re){const be=Re[C.__cacheKey];be.usedTimes--,be.usedTimes===0&&re(O),Object.keys(Re).length===0&&g.delete(se)}n.remove(O)}function re(O){const C=n.get(O);i.deleteTexture(C.__webglTexture);const se=O.source,Re=g.get(se);delete Re[C.__cacheKey],o.memory.textures--}function Me(O){const C=n.get(O);C.__depthDisposeCallback&&C.__depthDisposeCallback();const se=O.depthTexture;if(se&&se.renderTarget===O&&ie(se),O.isWebGLCubeRenderTarget)for(let be=0;be<6;be++){if(Array.isArray(C.__webglFramebuffer[be]))for(let Oe=0;Oe<C.__webglFramebuffer[be].length;Oe++)i.deleteFramebuffer(C.__webglFramebuffer[be][Oe]);else i.deleteFramebuffer(C.__webglFramebuffer[be]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[be])}else{if(Array.isArray(C.__webglFramebuffer))for(let be=0;be<C.__webglFramebuffer.length;be++)i.deleteFramebuffer(C.__webglFramebuffer[be]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let be=0;be<C.__webglColorRenderbuffer.length;be++)C.__webglColorRenderbuffer[be]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[be]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const Re=O.textures;for(let be=0,Oe=Re.length;be<Oe;be++){const Ve=n.get(Re[be]);Ve.__webglTexture&&(i.deleteTexture(Ve.__webglTexture),o.memory.textures--),n.remove(Re[be])}n.remove(O)}let ue=0;function pe(){ue=0}function ye(){return ue}function Ye(O){ue=O}function it(){const O=ue;return O>=r.maxTextures&&ft("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+r.maxTextures),ue+=1,O}function ee(O){const C=[];return C.push(O.wrapS),C.push(O.wrapT),C.push(O.wrapR||0),C.push(O.magFilter),C.push(O.minFilter),C.push(O.anisotropy),C.push(O.internalFormat),C.push(O.format),C.push(O.type),C.push(O.generateMipmaps),C.push(O.mipmapsAutoUpdate),C.push(O.premultiplyAlpha),C.push(O.flipY),C.push(O.unpackAlignment),C.push(O.colorSpace),C.join()}function Se(O,C){const se=n.get(O);if(O.isVideoTexture&&Gt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&se.__version!==O.version){const Re=O.image;if(Re===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if(Re.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{Xe(se,O,C);return}}else O.isExternalTexture&&(se.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,se.__webglTexture,i.TEXTURE0+C)}function Be(O,C){const se=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&se.__version!==O.version){Xe(se,O,C);return}else O.isExternalTexture&&(se.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,se.__webglTexture,i.TEXTURE0+C)}function Je(O,C){const se=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&se.__version!==O.version){Xe(se,O,C);return}t.bindTexture(i.TEXTURE_3D,se.__webglTexture,i.TEXTURE0+C)}function oe(O,C){const se=n.get(O);if(O.version>0&&se.__version!==O.version){et(se,O,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture,i.TEXTURE0+C)}const Pe={[us]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[go]:i.MIRRORED_REPEAT},Ft={[dn]:i.NEAREST,[df]:i.NEAREST_MIPMAP_NEAREST,[Xs]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[ao]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},lt={[ty]:i.NEVER,[Sf]:i.ALWAYS,[ny]:i.LESS,[bf]:i.LEQUAL,[iy]:i.EQUAL,[xf]:i.GEQUAL,[ry]:i.GREATER,[sy]:i.NOTEQUAL};function ce(O,C){if(C.type===ti&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Mn||C.magFilter===ao||C.magFilter===Xs||C.magFilter===wi||C.minFilter===Mn||C.minFilter===ao||C.minFilter===Xs||C.minFilter===wi)&&ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,Pe[C.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,Pe[C.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,Pe[C.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,Ft[C.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,Ft[C.minFilter]),C.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,lt[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===dn||C.minFilter!==Xs&&C.minFilter!==wi||C.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const se=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Ee(O,C){let se=!1;O.__webglInit===void 0&&(O.__webglInit=!0,C.addEventListener("dispose",q),G(C));const Re=C.source;let be=g.get(Re);be===void 0&&(be={},g.set(Re,be));const Oe=ee(C);if(Oe!==O.__cacheKey){be[Oe]===void 0&&(be[Oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,se=!0),be[Oe].usedTimes++;const Ve=be[O.__cacheKey];Ve!==void 0&&(be[O.__cacheKey].usedTimes--,Ve.usedTimes===0&&re(C)),O.__cacheKey=Oe,O.__webglTexture=be[Oe].texture}return se}function he(O,C,se){return Math.floor(Math.floor(O/se)/C)}function Qe(O,C,se,Re){const Oe=O.updateRanges;if(Oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,se,Re,C.data);else{Oe.sort((V,W)=>V.start-W.start);let Ve=0;for(let V=1;V<Oe.length;V++){const W=Oe[Ve],H=Oe[V],Le=W.start+W.count,Ie=he(H.start,C.width,4),De=he(W.start,C.width,4);H.start<=Le+1&&Ie===De&&he(H.start+H.count-1,C.width,4)===Ie?W.count=Math.max(W.count,H.start+H.count-W.start):(++Ve,Oe[Ve]=H)}Oe.length=Ve+1;const me=t.getParameter(i.UNPACK_ROW_LENGTH),ge=t.getParameter(i.UNPACK_SKIP_PIXELS),Ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let V=0,W=Oe.length;V<W;V++){const H=Oe[V],Le=Math.floor(H.start/4),Ie=Math.ceil(H.count/4),De=Le%C.width,tt=Math.floor(Le/C.width),_t=Ie,Te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,De),t.pixelStorei(i.UNPACK_SKIP_ROWS,tt),t.texSubImage2D(i.TEXTURE_2D,0,De,tt,_t,Te,se,Re,C.data)}O.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,me),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ue)}}function Xe(O,C,se){let Re=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Re=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Re=i.TEXTURE_3D);const be=Ee(O,C),Oe=C.source;t.bindTexture(Re,O.__webglTexture,i.TEXTURE0+se);const Ve=n.get(Oe);if(Oe.version!==Ve.__version||be===!0){if(t.activeTexture(i.TEXTURE0+se),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){const Te=Nt.getPrimaries(Nt.workingColorSpace),qe=C.colorSpace===ar?null:Nt.getPrimaries(C.colorSpace),bt=C.colorSpace===ar||Te===qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let ge=L(C.image,!1,r.maxTextureSize);ge=ut(C,ge);const Ue=s.convert(C.format,C.colorSpace),V=s.convert(C.type);let W=R(C.internalFormat,Ue,V,C.normalized,C.colorSpace,C.isVideoTexture);ce(Re,C);let H;const Le=C.mipmaps,Ie=C.isVideoTexture!==!0,De=Ve.__version===void 0||be===!0,tt=Oe.dataReady,_t=D(C,ge);if(C.isDepthTexture)W=E(C.format===or,C.type),De&&(Ie?t.texStorage2D(i.TEXTURE_2D,1,W,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,W,ge.width,ge.height,0,Ue,V,null));else if(C.isDataTexture)if(Le.length>0){Ie&&De&&t.texStorage2D(i.TEXTURE_2D,_t,W,Le[0].width,Le[0].height);for(let Te=0,qe=Le.length;Te<qe;Te++)H=Le[Te],Ie?tt&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,H.width,H.height,Ue,V,H.data):t.texImage2D(i.TEXTURE_2D,Te,W,H.width,H.height,0,Ue,V,H.data);C.generateMipmaps=!1}else Ie?(De&&t.texStorage2D(i.TEXTURE_2D,_t,W,ge.width,ge.height),tt&&Qe(C,ge,Ue,V)):t.texImage2D(i.TEXTURE_2D,0,W,ge.width,ge.height,0,Ue,V,ge.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ie&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_t,W,Le[0].width,Le[0].height,ge.depth);for(let Te=0,qe=Le.length;Te<qe;Te++)if(H=Le[Te],C.format!==ci)if(Ue!==null)if(Ie){if(tt)if(C.layerUpdates.size>0){const bt=ld(H.width,H.height,C.format,C.type);for(const je of C.layerUpdates){const wt=H.data.subarray(je*bt/H.data.BYTES_PER_ELEMENT,(je+1)*bt/H.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,je,H.width,H.height,1,Ue,wt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,H.width,H.height,ge.depth,Ue,H.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Te,W,H.width,H.height,ge.depth,0,H.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?tt&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,H.width,H.height,ge.depth,Ue,V,H.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Te,W,H.width,H.height,ge.depth,0,Ue,V,H.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Ie&&De&&t.texStorage2D(i.TEXTURE_2D,_t,W,Le[0].width,Le[0].height);for(let Te=0,qe=Le.length;Te<qe;Te++)H=Le[Te],C.format!==ci?Ue!==null?Ie?tt&&t.compressedTexSubImage2D(i.TEXTURE_2D,Te,0,0,H.width,H.height,Ue,H.data):t.compressedTexImage2D(i.TEXTURE_2D,Te,W,H.width,H.height,0,H.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?tt&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,H.width,H.height,Ue,V,H.data):t.texImage2D(i.TEXTURE_2D,Te,W,H.width,H.height,0,Ue,V,H.data)}else if(C.isDataArrayTexture)if(Ie){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_t,W,ge.width,ge.height,ge.depth),tt)if(C.layerUpdates.size>0){const Te=ld(ge.width,ge.height,C.format,C.type);for(const qe of C.layerUpdates){const bt=ge.data.subarray(qe*Te/ge.data.BYTES_PER_ELEMENT,(qe+1)*Te/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qe,ge.width,ge.height,1,Ue,V,bt)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Ue,V,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,W,ge.width,ge.height,ge.depth,0,Ue,V,ge.data);else if(C.isData3DTexture)Ie?(De&&t.texStorage3D(i.TEXTURE_3D,_t,W,ge.width,ge.height,ge.depth),tt&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Ue,V,ge.data)):t.texImage3D(i.TEXTURE_3D,0,W,ge.width,ge.height,ge.depth,0,Ue,V,ge.data);else if(C.isFramebufferTexture){if(De)if(Ie)t.texStorage2D(i.TEXTURE_2D,_t,W,ge.width,ge.height);else{let Te=ge.width,qe=ge.height;for(let bt=0;bt<_t;bt++)t.texImage2D(i.TEXTURE_2D,bt,W,Te,qe,0,Ue,V,null),Te>>=1,qe>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in i){const Te=i.canvas;if(Te.hasAttribute("layoutsubtree")||Te.setAttribute("layoutsubtree","true"),ge.parentNode!==Te){Te.appendChild(ge),m.add(C),Te.onpaint=qe=>{const bt=qe.changedElements;for(const je of m)bt.includes(je.image)&&(je.needsUpdate=!0)},Te.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ge);else{const bt=i.RGBA,je=i.RGBA,wt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,bt,je,wt,ge)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Le.length>0){if(Ie&&De){const Te=mt(Le[0]);t.texStorage2D(i.TEXTURE_2D,_t,W,Te.width,Te.height)}for(let Te=0,qe=Le.length;Te<qe;Te++)H=Le[Te],Ie?tt&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,Ue,V,H):t.texImage2D(i.TEXTURE_2D,Te,W,Ue,V,H);C.generateMipmaps=!1}else if(Ie){if(De){const Te=mt(ge);t.texStorage2D(i.TEXTURE_2D,_t,W,Te.width,Te.height)}tt&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ue,V,ge)}else t.texImage2D(i.TEXTURE_2D,0,W,Ue,V,ge);U(C)&&C.mipmapsAutoUpdate===!0&&I(Re),Ve.__version=Oe.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function et(O,C,se){if(C.image.length!==6)return;const Re=Ee(O,C),be=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+se);const Oe=n.get(be);if(be.version!==Oe.__version||Re===!0){t.activeTexture(i.TEXTURE0+se);const Ve=Nt.getPrimaries(Nt.workingColorSpace),me=C.colorSpace===ar?null:Nt.getPrimaries(C.colorSpace),ge=C.colorSpace===ar||Ve===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);const Ue=C.isCompressedTexture||C.image[0].isCompressedTexture,V=C.image[0]&&C.image[0].isDataTexture,W=[];for(let je=0;je<6;je++)!Ue&&!V?W[je]=L(C.image[je],!0,r.maxCubemapSize):W[je]=V?C.image[je].image:C.image[je],W[je]=ut(C,W[je]);const H=W[0],Le=s.convert(C.format,C.colorSpace),Ie=s.convert(C.type);let De=R(C.internalFormat,Le,Ie,C.normalized,C.colorSpace);const tt=C.isVideoTexture!==!0,_t=Oe.__version===void 0||Re===!0,Te=be.dataReady;let qe=D(C,H);ce(i.TEXTURE_CUBE_MAP,C);let bt;if(C.isDepthTexture){if(De=E(C.format===or,C.type),_t)if(tt)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,De,H.width,H.height);else for(let je=0;je<6;je++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,0,De,H.width,H.height,0,Le,Ie,null)}else if(Ue){tt&&_t&&t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,De,H.width,H.height);for(let je=0;je<6;je++){bt=W[je].mipmaps;for(let wt=0;wt<bt.length;wt++){const Vt=bt[wt];C.format!==ci?Le!==null?tt?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,wt,0,0,Vt.width,Vt.height,Le,Vt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,wt,De,Vt.width,Vt.height,0,Vt.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,wt,0,0,Vt.width,Vt.height,Le,Ie,Vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,wt,De,Vt.width,Vt.height,0,Le,Ie,Vt.data)}}}else{if(bt=C.mipmaps,tt&&_t){bt.length>0&&qe++;const je=mt(W[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,De,je.width,je.height)}for(let je=0;je<6;je++)if(V){tt?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,0,0,0,W[je].width,W[je].height,Le,Ie,W[je].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,0,De,W[je].width,W[je].height,0,Le,Ie,W[je].data);for(let wt=0;wt<bt.length;wt++){const Cn=bt[wt].image[je].image;tt?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,wt+1,0,0,Cn.width,Cn.height,Le,Ie,Cn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,wt+1,De,Cn.width,Cn.height,0,Le,Ie,Cn.data)}}else{tt?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,0,0,0,Le,Ie,W[je]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,0,De,Le,Ie,W[je]);for(let wt=0;wt<bt.length;wt++){const Vt=bt[wt];tt?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,wt+1,0,0,Le,Ie,Vt.image[je]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,wt+1,De,Le,Ie,Vt.image[je])}}}U(C)&&C.mipmapsAutoUpdate===!0&&I(i.TEXTURE_CUBE_MAP),Oe.__version=be.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function _e(O,C,se,Re,be,Oe){const Ve=s.convert(se.format,se.colorSpace),me=s.convert(se.type),ge=R(se.internalFormat,Ve,me,se.normalized,se.colorSpace),Ue=n.get(C),V=n.get(se);if(V.__renderTarget=C,!Ue.__hasExternalTextures){const W=Math.max(1,C.width>>Oe),H=Math.max(1,C.height>>Oe);be===i.TEXTURE_3D||be===i.TEXTURE_2D_ARRAY?t.texImage3D(be,Oe,ge,W,H,C.depth,0,Ve,me,null):t.texImage2D(be,Oe,ge,W,H,0,Ve,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),ze(C)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,be,V.__webglTexture,0,It(C)):(be===i.TEXTURE_2D||be>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&be<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Re,be,V.__webglTexture,Oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(O,C,se){if(i.bindRenderbuffer(i.RENDERBUFFER,O),C.depthBuffer){const Re=C.depthTexture,be=Re&&Re.isDepthTexture?Re.type:null,Oe=E(C.stencilBuffer,be),Ve=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ze(C)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(C),Oe,C.width,C.height):se?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(C),Oe,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Oe,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ve,i.RENDERBUFFER,O)}else{const Re=C.textures;for(let be=0;be<Re.length;be++){const Oe=Re[be],Ve=s.convert(Oe.format,Oe.colorSpace),me=s.convert(Oe.type),ge=R(Oe.internalFormat,Ve,me,Oe.normalized,Oe.colorSpace);ze(C)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(C),ge,C.width,C.height):se?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(C),ge,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ge,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(O,C,se){const Re=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const be=n.get(C.depthTexture);be.__renderTarget=C;const Oe=Re?C.depthTexture.image[0]:C.depthTexture.image;(!be.__webglTexture||Oe.width!==C.width||Oe.height!==C.height)&&(Oe.width=C.width,Oe.height=C.height,C.depthTexture.needsUpdate=!0),Re?oe(C.depthTexture,0):Se(C.depthTexture,0);const Ve=be.__webglTexture,me=It(C),ge=Re?i.TEXTURE_CUBE_MAP_POSITIVE_X+se:i.TEXTURE_2D,Ue=C.depthTexture.format===or?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===ur)ze(C)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ue,ge,Ve,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,Ue,ge,Ve,0);else if(C.depthTexture.format===or)ze(C)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ue,ge,Ve,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,Ue,ge,Ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Et(O){const C=n.get(O),se=O.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==O.depthTexture){const Re=O.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Re){const be=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Re.removeEventListener("dispose",be)};Re.addEventListener("dispose",be),C.__depthDisposeCallback=be}C.__boundDepthTexture=Re}if(O.depthTexture&&!C.__autoAllocateDepthBuffer)if(se)for(let Re=0;Re<6;Re++)gt(C.__webglFramebuffer[Re],O,Re);else O.texture.mipmaps.length>0?gt(C.__webglFramebuffer[0],O,0):gt(C.__webglFramebuffer,O,0);else if(se){C.__webglDepthbuffer=[];for(let Re=0;Re<6;Re++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[Re]),C.__webglDepthbuffer[Re]===void 0)C.__webglDepthbuffer[Re]=i.createRenderbuffer(),rt(C.__webglDepthbuffer[Re],O,!1);else{const be=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=C.__webglDepthbuffer[Re];i.bindRenderbuffer(i.RENDERBUFFER,Oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,Oe)}}else if(O.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),rt(C.__webglDepthbuffer,O,!1);else{const be=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,Oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(O,C,se){const Re=n.get(O);C!==void 0&&_e(Re.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),se!==void 0&&Et(O)}function at(O){const C=O.texture,se=n.get(O),Re=n.get(C);O.addEventListener("dispose",Y),G(O);const be=O.textures,Oe=O.isWebGLCubeRenderTarget===!0,Ve=be.length>1;if(Ve||(Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture()),Re.__version=C.version,o.memory.textures++),Oe){se.__webglFramebuffer=[];for(let me=0;me<6;me++)if(C.mipmaps.length>0){se.__webglFramebuffer[me]=[];for(let ge=0;ge<C.mipmaps.length;ge++)se.__webglFramebuffer[me][ge]=i.createFramebuffer()}else se.__webglFramebuffer[me]=i.createFramebuffer()}else{if(C.mipmaps.length>0){se.__webglFramebuffer=[];for(let me=0;me<C.mipmaps.length;me++)se.__webglFramebuffer[me]=i.createFramebuffer()}else se.__webglFramebuffer=i.createFramebuffer();if(Ve)for(let me=0,ge=be.length;me<ge;me++){const Ue=n.get(be[me]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&ze(O)===!1){se.__webglMultisampledFramebuffer=i.createFramebuffer(),se.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let me=0;me<be.length;me++){const ge=be[me];se.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,se.__webglColorRenderbuffer[me]);const Ue=s.convert(ge.format,ge.colorSpace),V=s.convert(ge.type),W=R(ge.internalFormat,Ue,V,ge.normalized,ge.colorSpace,O.isXRRenderTarget===!0),H=It(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,H,W,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,se.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(se.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(se.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Oe){t.bindTexture(i.TEXTURE_CUBE_MAP,Re.__webglTexture),ce(i.TEXTURE_CUBE_MAP,C);for(let me=0;me<6;me++)if(C.mipmaps.length>0)for(let ge=0;ge<C.mipmaps.length;ge++)_e(se.__webglFramebuffer[me][ge],O,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ge);else _e(se.__webglFramebuffer[me],O,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);U(C)?I(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Ve){for(let me=0,ge=be.length;me<ge;me++){const Ue=be[me],V=n.get(Ue);let W=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(W=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(W,V.__webglTexture),ce(W,Ue),_e(se.__webglFramebuffer,O,Ue,i.COLOR_ATTACHMENT0+me,W,0),U(Ue)&&I(W)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(me=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,Re.__webglTexture),ce(me,C),C.mipmaps.length>0)for(let ge=0;ge<C.mipmaps.length;ge++)_e(se.__webglFramebuffer[ge],O,C,i.COLOR_ATTACHMENT0,me,ge);else _e(se.__webglFramebuffer,O,C,i.COLOR_ATTACHMENT0,me,0);U(C)?I(me):C.mipmaps.length>0&&i.texParameteri(me,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}O.depthBuffer&&Et(O)}function X(O){const C=O.textures;for(let se=0,Re=C.length;se<Re;se++){const be=C[se];if(U(be)&&be.mipmapsAutoUpdate===!0){const Oe=F(O),Ve=n.get(be).__webglTexture;t.bindTexture(Oe,Ve),I(Oe),t.unbindTexture()}}}const ht=[];function ot(O){if(O.samples>0){if(ze(O)===!1){const C=O.textures,se=O.width,Re=O.height;let be=i.COLOR_BUFFER_BIT;const Oe=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ve=n.get(O),me=C.length>1;if(me)for(let Ue=0;Ue<C.length;Ue++)t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let Ue=0;Ue<C.length;Ue++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(be|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(be|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ve.__webglColorRenderbuffer[Ue]);const V=n.get(C[Ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,se,Re,0,0,se,Re,be,i.NEAREST),h===!0&&(ht.length=0,ht.push(i.COLOR_ATTACHMENT0+Ue),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&ht.push(Oe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Ue=0;Ue<C.length;Ue++){t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,Ve.__webglColorRenderbuffer[Ue]);const V=n.get(C[Ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,V,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&h){const C=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function It(O){return Math.min(r.maxSamples,O.samples)}function ze(O){const C=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Gt(O){const C=o.render.frame;f.get(O)!==C&&(f.set(O,C),O.update())}function ut(O,C){const se=O.colorSpace,Re=O.format,be=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||se!==$n&&se!==ar&&(Nt.getTransfer(se)===Xt?(Re!==ci||be!==qn)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xt("WebGLTextures: Unsupported texture color space:",se)),C}function mt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(d.width=O.naturalWidth||O.width,d.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(d.width=O.displayWidth,d.height=O.displayHeight):(d.width=O.width,d.height=O.height),d}this.allocateTextureUnit=it,this.resetTextureUnits=pe,this.getTextureUnits=ye,this.setTextureUnits=Ye,this.setTexture2D=Se,this.setTexture2DArray=Be,this.setTexture3D=Je,this.setTextureCube=oe,this.rebindTextures=Ke,this.setupRenderTarget=at,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ze,this.dispose=te}function R2(i,e){function t(n,r=ar){let s;const o=Nt.getTransfer(r);if(n===qn)return i.UNSIGNED_BYTE;if(n===zc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_f)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ff)return i.BYTE;if(n===pf)return i.SHORT;if(n===na)return i.UNSIGNED_SHORT;if(n===Bc)return i.INT;if(n===Ri)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===Ci)return i.HALF_FLOAT;if(n===gf)return i.ALPHA;if(n===vf)return i.RGB;if(n===ci)return i.RGBA;if(n===ur)return i.DEPTH_COMPONENT;if(n===or)return i.DEPTH_STENCIL;if(n===Gc)return i.RED;if(n===Vc)return i.RED_INTEGER;if(n===Dr)return i.RG;if(n===Wc)return i.RG_INTEGER;if(n===Xc)return i.RGBA_INTEGER;if(n===oo||n===lo||n===co||n===uo)if(o===Xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===oo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===oo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===co)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xl||n===jl||n===ql||n===Yl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Xl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ql)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kl||n===$l||n===Zl||n===Jl||n===Ql||n===vo||n===ec)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Kl||n===$l)return o===Xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Zl)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jl)return s.COMPRESSED_R11_EAC;if(n===Ql)return s.COMPRESSED_SIGNED_R11_EAC;if(n===vo)return s.COMPRESSED_RG11_EAC;if(n===ec)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===tc||n===nc||n===ic||n===rc||n===sc||n===ac||n===oc||n===lc||n===cc||n===uc||n===hc||n===dc||n===fc||n===pc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===tc)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nc)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ic)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rc)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sc)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ac)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oc)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lc)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cc)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uc)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hc)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dc)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fc)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pc)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mc||n===_c||n===gc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===mc)return o===Xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_c)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vc||n===yc||n===yo||n===bc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===vc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===yc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const C2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P2=`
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

}`;class L2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Uf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Nr({vertexShader:C2,fragmentShader:P2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Zn(new gs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class I2 extends dr{constructor(e,t){super();const n=this;let r=null,s=1,o=null,c="local-floor",h=1,d=null,f=null,m=null,_=null,g=null,S=null;const T=typeof XRWebGLBinding<"u",y=new L2,b={},L=t.getContextAttributes();let U=null,I=null;const F=[],R=[],E=new yt;let D=null,G=null;const N=new Dn;N.viewport=new Kt;const q=new Dn;q.viewport=new Kt;const Y=[N,q],ie=new Nb;let B=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let Se=F[ee];return Se===void 0&&(Se=new rl,F[ee]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(ee){let Se=F[ee];return Se===void 0&&(Se=new rl,F[ee]=Se),Se.getGripSpace()},this.getHand=function(ee){let Se=F[ee];return Se===void 0&&(Se=new rl,F[ee]=Se),Se.getHandSpace()};function le(ee){const Se=R.indexOf(ee.inputSource);if(Se===-1)return;const Be=F[Se];Be!==void 0&&(Be.update(ee.inputSource,ee.frame,d||o),Be.dispatchEvent({type:ee.type,data:ee.inputSource}))}function re(){r.removeEventListener("select",le),r.removeEventListener("selectstart",le),r.removeEventListener("selectend",le),r.removeEventListener("squeeze",le),r.removeEventListener("squeezestart",le),r.removeEventListener("squeezeend",le),r.removeEventListener("end",re),r.removeEventListener("inputsourceschange",Me);for(let ee=0;ee<F.length;ee++){const Se=R[ee];Se!==null&&(R[ee]=null,F[ee].disconnect(Se))}B=null,te=null,y.reset();for(const ee in b)delete b[ee];if(e.setRenderTarget(U),g=null,_=null,m=null,r=null,I=null,it.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(E.width,E.height,!1),G!==null){const ee=G.camera;ee.fov=G.fov,ee.zoom=G.zoom,ee.updateProjectionMatrix(),G=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,n.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){c=ee,n.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(ee){d=ee},this.getBaseLayer=function(){return _!==null?_:g},this.getBinding=function(){return m===null&&T&&(m=new XRWebGLBinding(r,t)),m},this.getFrame=function(){return S},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(U=e.getRenderTarget(),r.addEventListener("select",le),r.addEventListener("selectstart",le),r.addEventListener("selectend",le),r.addEventListener("squeeze",le),r.addEventListener("squeezestart",le),r.addEventListener("squeezeend",le),r.addEventListener("end",re),r.addEventListener("inputsourceschange",Me),L.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(E),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Be=null,Je=null,oe=null;L.depth&&(oe=L.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Be=L.stencil?or:ur,Je=L.stencil?hs:Ri);const Pe={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};m=this.getBinding(),_=m.createProjectionLayer(Pe),r.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),I=new di(_.textureWidth,_.textureHeight,{format:ci,type:qn,depthTexture:new fs(_.textureWidth,_.textureHeight,Je,void 0,void 0,void 0,void 0,void 0,void 0,Be),stencilBuffer:L.stencil,colorSpace:e.outputColorSpace,samples:L.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const Be={antialias:L.antialias,alpha:!0,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,t,Be),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),I=new di(g.framebufferWidth,g.framebufferHeight,{format:ci,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:L.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(h),d=null,o=await r.requestReferenceSpace(c),it.setContext(r),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Me(ee){for(let Se=0;Se<ee.removed.length;Se++){const Be=ee.removed[Se],Je=R.indexOf(Be);Je>=0&&(R[Je]=null,F[Je].disconnect(Be))}for(let Se=0;Se<ee.added.length;Se++){const Be=ee.added[Se];let Je=R.indexOf(Be);if(Je===-1){for(let Pe=0;Pe<F.length;Pe++)if(Pe>=R.length){R.push(Be),Je=Pe;break}else if(R[Pe]===null){R[Pe]=Be,Je=Pe;break}if(Je===-1)break}const oe=F[Je];oe&&oe.connect(Be)}}function ue(ee,Se){Se===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(Se.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let Se=ee.near,Be=ee.far;y.texture!==null&&(y.depthNear>0&&(Se=y.depthNear),y.depthFar>0&&(Be=y.depthFar)),ie.near=q.near=N.near=Se,ie.far=q.far=N.far=Be,(B!==ie.near||te!==ie.far)&&(r.updateRenderState({depthNear:ie.near,depthFar:ie.far}),B=ie.near,te=ie.far),ie.layers.mask=ee.layers.mask|6,N.layers.mask=ie.layers.mask&-5,q.layers.mask=ie.layers.mask&-3;const Je=ee.parent,oe=ie.cameras;ue(ie,Je);for(let Pe=0;Pe<oe.length;Pe++)ue(oe[Pe],Je);ie.projectionMatrix.copy(N.projectionMatrix),ie.projectionMatrixInverse.copy(N.projectionMatrixInverse),G===null&&ee.isPerspectiveCamera&&(G={camera:ee,fov:ee.fov,zoom:ee.zoom}),pe(ee,ie,Je)};function pe(ee,Se,Be){Be===null?ee.matrix.copy(Se.matrixWorld):(ee.matrix.copy(Be.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(Se.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(Se.projectionMatrix),ee.projectionMatrixInverse.copy(Se.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=ds*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return ie},this.getFoveation=function(){if(!(_===null&&g===null))return h},this.setFoveation=function(ee){h=ee,_!==null&&(_.fixedFoveation=ee),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=ee)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(ie)},this.getCameraTexture=function(ee){return b[ee]};let ye=null;function Ye(ee,Se){if(f=Se.getViewerPose(d||o),S=Se,f!==null){const Be=f.views;g!==null&&(e.setRenderTargetFramebuffer(I,g.framebuffer),e.setRenderTarget(I));let Je=!1;Be.length!==ie.cameras.length&&(ie.cameras.length=0,Je=!0);for(let lt=0;lt<Be.length;lt++){const ce=Be[lt];let Ee=null;if(g!==null)Ee=g.getViewport(ce);else{const Qe=m.getViewSubImage(_,ce);Ee=Qe.viewport,lt===0&&(e.setRenderTargetTextures(I,Qe.colorTexture,Qe.depthStencilTexture),e.setRenderTarget(I))}let he=Y[lt];he===void 0&&(he=new Dn,he.layers.enable(lt),he.viewport=new Kt,Y[lt]=he),he.matrix.fromArray(ce.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(ce.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),lt===0&&(ie.matrix.copy(he.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale)),Je===!0&&ie.cameras.push(he)}const oe=r.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&T){m=n.getBinding();const lt=m.getDepthInformation(Be[0]);lt&&lt.isValid&&lt.texture&&y.init(lt,r.renderState)}if(oe&&oe.includes("camera-access")&&T){e.state.unbindTexture(),m=n.getBinding();for(let lt=0;lt<Be.length;lt++){const ce=Be[lt].camera;if(ce){let Ee=b[ce];Ee||(Ee=new Uf,b[ce]=Ee);const he=m.getCameraImage(ce);Ee.sourceTexture=he}}}}for(let Be=0;Be<F.length;Be++){const Je=R[Be],oe=F[Be];Je!==null&&oe!==void 0&&oe.update(Je,Se,d||o)}ye&&ye(ee,Se),Se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Se}),S=null}const it=new Gf;it.setAnimationLoop(Ye),this.setAnimationLoop=function(ee){ye=ee},this.dispose=function(){}}}const D2=new St,Jf=new Mt;Jf.set(-1,0,0,0,1,0,0,0,1);function N2(i,e){function t(y,b){y.matrixAutoUpdate===!0&&y.updateMatrix(),b.value.copy(y.matrix)}function n(y,b){b.color.getRGB(y.fogColor.value,Of(i)),b.isFog?(y.fogNear.value=b.near,y.fogFar.value=b.far):b.isFogExp2&&(y.fogDensity.value=b.density)}function r(y,b,L,U,I){b.isNodeMaterial?b.uniformsNeedUpdate=!1:b.isMeshBasicMaterial?s(y,b):b.isMeshLambertMaterial?(s(y,b),b.envMap&&(y.envMapIntensity.value=b.envMapIntensity)):b.isMeshToonMaterial?(s(y,b),m(y,b)):b.isMeshPhongMaterial?(s(y,b),f(y,b),b.envMap&&(y.envMapIntensity.value=b.envMapIntensity)):b.isMeshStandardMaterial?(s(y,b),_(y,b),b.isMeshPhysicalMaterial&&g(y,b,I)):b.isMeshMatcapMaterial?(s(y,b),S(y,b)):b.isMeshDepthMaterial?s(y,b):b.isMeshDistanceMaterial?(s(y,b),T(y,b)):b.isMeshNormalMaterial?s(y,b):b.isLineBasicMaterial?(o(y,b),b.isLineDashedMaterial&&c(y,b)):b.isPointsMaterial?h(y,b,L,U):b.isSpriteMaterial?d(y,b):b.isShadowMaterial?(y.color.value.copy(b.color),y.opacity.value=b.opacity):b.isShaderMaterial&&(b.uniformsNeedUpdate=!1)}function s(y,b){y.opacity.value=b.opacity,b.color&&y.diffuse.value.copy(b.color),b.emissive&&y.emissive.value.copy(b.emissive).multiplyScalar(b.emissiveIntensity),b.map&&(y.map.value=b.map,t(b.map,y.mapTransform)),b.alphaMap&&(y.alphaMap.value=b.alphaMap,t(b.alphaMap,y.alphaMapTransform)),b.bumpMap&&(y.bumpMap.value=b.bumpMap,t(b.bumpMap,y.bumpMapTransform),y.bumpScale.value=b.bumpScale,b.side===Wn&&(y.bumpScale.value*=-1)),b.normalMap&&(y.normalMap.value=b.normalMap,t(b.normalMap,y.normalMapTransform),y.normalScale.value.copy(b.normalScale),b.side===Wn&&y.normalScale.value.negate()),b.displacementMap&&(y.displacementMap.value=b.displacementMap,t(b.displacementMap,y.displacementMapTransform),y.displacementScale.value=b.displacementScale,y.displacementBias.value=b.displacementBias),b.emissiveMap&&(y.emissiveMap.value=b.emissiveMap,t(b.emissiveMap,y.emissiveMapTransform)),b.specularMap&&(y.specularMap.value=b.specularMap,t(b.specularMap,y.specularMapTransform)),b.alphaTest>0&&(y.alphaTest.value=b.alphaTest);const L=e.get(b),U=L.envMap,I=L.envMapRotation;U&&(y.envMap.value=U,y.envMapRotation.value.setFromMatrix4(D2.makeRotationFromEuler(I)).transpose(),U.isCubeTexture&&U.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Jf),y.reflectivity.value=b.reflectivity,y.ior.value=b.ior,y.refractionRatio.value=b.refractionRatio),b.lightMap&&(y.lightMap.value=b.lightMap,y.lightMapIntensity.value=b.lightMapIntensity,t(b.lightMap,y.lightMapTransform)),b.aoMap&&(y.aoMap.value=b.aoMap,y.aoMapIntensity.value=b.aoMapIntensity,t(b.aoMap,y.aoMapTransform))}function o(y,b){y.diffuse.value.copy(b.color),y.opacity.value=b.opacity,b.map&&(y.map.value=b.map,t(b.map,y.mapTransform))}function c(y,b){y.dashSize.value=b.dashSize,y.totalSize.value=b.dashSize+b.gapSize,y.scale.value=b.scale}function h(y,b,L,U){y.diffuse.value.copy(b.color),y.opacity.value=b.opacity,y.size.value=b.size*L,y.scale.value=U*.5,b.map&&(y.map.value=b.map,t(b.map,y.uvTransform)),b.alphaMap&&(y.alphaMap.value=b.alphaMap,t(b.alphaMap,y.alphaMapTransform)),b.alphaTest>0&&(y.alphaTest.value=b.alphaTest)}function d(y,b){y.diffuse.value.copy(b.color),y.opacity.value=b.opacity,y.rotation.value=b.rotation,b.map&&(y.map.value=b.map,t(b.map,y.mapTransform)),b.alphaMap&&(y.alphaMap.value=b.alphaMap,t(b.alphaMap,y.alphaMapTransform)),b.alphaTest>0&&(y.alphaTest.value=b.alphaTest)}function f(y,b){y.specular.value.copy(b.specular),y.shininess.value=Math.max(b.shininess,1e-4)}function m(y,b){b.gradientMap&&(y.gradientMap.value=b.gradientMap)}function _(y,b){y.metalness.value=b.metalness,b.metalnessMap&&(y.metalnessMap.value=b.metalnessMap,t(b.metalnessMap,y.metalnessMapTransform)),y.roughness.value=b.roughness,b.roughnessMap&&(y.roughnessMap.value=b.roughnessMap,t(b.roughnessMap,y.roughnessMapTransform)),b.envMap&&(y.envMapIntensity.value=b.envMapIntensity)}function g(y,b,L){y.ior.value=b.ior,b.diffuseRoughness>0&&(y.diffuseRoughness.value=b.diffuseRoughness,b.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=b.diffuseRoughnessMap,t(b.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),b.sheen>0&&(y.sheenColor.value.copy(b.sheenColor).multiplyScalar(b.sheen),y.sheenRoughness.value=b.sheenRoughness,b.sheenColorMap&&(y.sheenColorMap.value=b.sheenColorMap,t(b.sheenColorMap,y.sheenColorMapTransform)),b.sheenRoughnessMap&&(y.sheenRoughnessMap.value=b.sheenRoughnessMap,t(b.sheenRoughnessMap,y.sheenRoughnessMapTransform))),b.clearcoat>0&&(y.clearcoat.value=b.clearcoat,y.clearcoatRoughness.value=b.clearcoatRoughness,b.clearcoatMap&&(y.clearcoatMap.value=b.clearcoatMap,t(b.clearcoatMap,y.clearcoatMapTransform)),b.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=b.clearcoatRoughnessMap,t(b.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),b.clearcoatNormalMap&&(y.clearcoatNormalMap.value=b.clearcoatNormalMap,t(b.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(b.clearcoatNormalScale),b.side===Wn&&y.clearcoatNormalScale.value.negate())),b.dispersion>0&&(y.dispersion.value=b.dispersion),b.retroreflectivity>0&&(y.retroreflectivity.value=b.retroreflectivity),b.iridescence>0&&(y.iridescence.value=b.iridescence,y.iridescenceIOR.value=b.iridescenceIOR,y.iridescenceThicknessMinimum.value=b.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=b.iridescenceThicknessMaximum,b.iridescenceMap&&(y.iridescenceMap.value=b.iridescenceMap,t(b.iridescenceMap,y.iridescenceMapTransform)),b.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=b.iridescenceThicknessMap,t(b.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),b.transmission>0&&(y.transmission.value=b.transmission,y.transmissionSamplerMap.value=L.texture,y.transmissionSamplerSize.value.set(L.width,L.height),b.transmissionMap&&(y.transmissionMap.value=b.transmissionMap,t(b.transmissionMap,y.transmissionMapTransform)),y.thickness.value=b.thickness,b.thicknessMap&&(y.thicknessMap.value=b.thicknessMap,t(b.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=b.attenuationDistance,y.attenuationColor.value.copy(b.attenuationColor)),b.anisotropy>0&&(y.anisotropyVector.value.set(b.anisotropy*Math.cos(b.anisotropyRotation),b.anisotropy*Math.sin(b.anisotropyRotation)),b.anisotropyMap&&(y.anisotropyMap.value=b.anisotropyMap,t(b.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=b.specularIntensity,y.specularColor.value.copy(b.specularColor),b.specularColorMap&&(y.specularColorMap.value=b.specularColorMap,t(b.specularColorMap,y.specularColorMapTransform)),b.specularIntensityMap&&(y.specularIntensityMap.value=b.specularIntensityMap,t(b.specularIntensityMap,y.specularIntensityMapTransform))}function S(y,b){b.matcap&&(y.matcap.value=b.matcap)}function T(y,b){const L=e.get(b).light;y.referencePosition.value.setFromMatrixPosition(L.matrixWorld),y.nearDistance.value=L.shadow.camera.near,y.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function F2(i,e,t,n){let r={},s={};function o(L,U){const I=U.program;n.uniformBlockBinding(L,I,r[L.id])}function c(L,U){let I=r[L.id];I===void 0&&(S(L),I=h(L),r[L.id]=I,L.addEventListener("dispose",y));const F=U.program;n.updateUBOMapping(L,F);const R=e.render.frame;s[L.id]!==R&&(d(L),s[L.id]=R)}function h(L){const U=i.createBuffer(),I=L.__size,F=L.usage;return i.bindBuffer(i.UNIFORM_BUFFER,U),i.bufferData(i.UNIFORM_BUFFER,I,F),i.bindBuffer(i.UNIFORM_BUFFER,null),U}function d(L){const U=r[L.id],I=L.uniforms,F=L.__cache;i.bindBuffer(i.UNIFORM_BUFFER,U);for(let R=0,E=I.length;R<E;R++){const D=I[R];if(Array.isArray(D))for(let G=0,N=D.length;G<N;G++)f(D[G],R,G,F);else f(D,R,0,F)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(L,U,I,F){if(_(L,U,I,F)===!0){const R=L.__offset,E=L.value;if(Array.isArray(E)){let D=0;for(let G=0;G<E.length;G++){const N=E[G],q=T(N,!0);m(N,L.__data,D),D+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else m(E,L.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,L.__data)}}function m(L,U,I){typeof L=="number"||typeof L=="boolean"?U[I]=L:L.isMatrix3?(U[I]=L.elements[0],U[I+1]=L.elements[1],U[I+2]=L.elements[2],U[I+3]=0,U[I+4]=L.elements[3],U[I+5]=L.elements[4],U[I+6]=L.elements[5],U[I+7]=0,U[I+8]=L.elements[6],U[I+9]=L.elements[7],U[I+10]=L.elements[8],U[I+11]=0):ArrayBuffer.isView(L)?U.set(L.subarray(0,U.length-I),I):L.toArray(U,I)}function _(L,U,I,F){const R=L.value,E=U+"_"+I;if(Array.isArray(R)){F[E]===void 0&&(F[E]=[]);const D=F[E];let G=!1;for(let N=0;N<R.length;N++)g(R[N],D,N)===!0&&(G=!0);return G}return g(R,F,E)}function g(L,U,I){if(U[I]===void 0)return typeof L=="number"||typeof L=="boolean"?U[I]=L:ArrayBuffer.isView(L)?U[I]=L.slice():U[I]=L.clone(),!0;{const F=U[I];if(typeof L=="number"||typeof L=="boolean"){if(F!==L)return U[I]=L,!0}else{if(ArrayBuffer.isView(L))return!0;if(F.equals(L)===!1)return F.copy(L),!0}}return!1}function S(L){const U=L.uniforms;let I=0;const F=16;for(let E=0,D=U.length;E<D;E++){const G=Array.isArray(U[E])?U[E]:[U[E]];for(let N=0,q=G.length;N<q;N++){const Y=G[N],ie=Array.isArray(Y.value)?Y.value:[Y.value],B=Array.isArray(U[E])||Array.isArray(Y.value);let te=I;for(let re=0,Me=ie.length;re<Me;re++){const ue=ie[re],pe=T(ue,B),ye=I%F,Ye=ye%pe.boundary,it=ye+Ye;I+=Ye,it!==0&&F-it<pe.storage&&(I+=F-it),re===0&&(te=I),I+=pe.storage}const le=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new le((I-te)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=te}}const R=I%F;return R>0&&(I+=F-R),L.__size=I,L.__cache={},this}function T(L,U){const I={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(I.boundary=4,I.storage=4):L.isVector2?(I.boundary=8,I.storage=8):L.isVector3||L.isColor?(I.boundary=16,I.storage=12):L.isVector4?(I.boundary=16,I.storage=16):L.isMatrix3?(I.boundary=16,I.storage=48):L.isMatrix4?(I.boundary=16,I.storage=64):L.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(L)?(I.boundary=16,I.storage=L.byteLength):ft("WebGLRenderer: Unsupported uniform value type.",L),U===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function y(L){const U=L.target;U.removeEventListener("dispose",y),i.deleteBuffer(r[U.id]),delete r[U.id],delete s[U.id]}function b(){for(const L in r)i.deleteBuffer(r[L]);r={},s={}}return{bind:o,update:c,dispose:b}}const U2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let bi=null;function O2(){return bi===null&&(bi=new Zc(U2,16,16,Dr,Ci),bi.name="DFG_LUT",bi.minFilter=Mn,bi.magFilter=Mn,bi.wrapS=Ei,bi.wrapT=Ei,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}class k2{constructor(e={}){const{canvas:t=ly(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:d=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:_=!1,outputBufferType:g=qn}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=n.getContextAttributes().alpha}else S=o;const T=g,y=new Set([Xc,Wc,Vc]),b=new Set([qn,Ri,na,hs,zc,Hc]),L=new Uint32Array(4),U=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[]};let F=null,R=null;const E=[],D=[];let G=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let q=!1,Y=null,ie=null,B=null,te=null;this._outputColorSpace=hn;let le=0,re=0,Me=null,ue=-1,pe=null;const ye=new Kt,Ye=new Kt;let it=null;const ee=new vt(0);let Se=0,Be=t.width,Je=t.height,oe=1,Pe=null,Ft=null;const lt=new Kt(0,0,Be,Je),ce=new Kt(0,0,Be,Je);let Ee=!1;const he=new oa,Qe=new Qc;let Xe=!1,et=!1;const _e=new St,rt=new K,gt=new Kt,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ke=!1;function at(){return Me===null?oe:1}let X=n;function ht(x,z){return t.getContext(x,z)}let ot,It,ze,Gt,ut,mt,O,C,se,Re,be,Oe,Ve,me,ge,Ue,V,W,H,Le,Ie,De,tt;try{const x={alpha:!0,depth:r,stencil:s,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Oc}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",bt,!1),t.addEventListener("webglcontextcreationerror",je,!1),X===null){const z="webgl2";if(X=ht(z,x),X===null)throw ht(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_t()}catch(x){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",bt,!1),t.removeEventListener("webglcontextcreationerror",je,!1),xt("WebGLRenderer: "+x.message),x}function _t(){ot=new HM(X),ot.init(),Ie=new R2(X,ot),It=new PM(X,ot,e,Ie),ze=new T2(X,ot),It.reversedDepthBuffer&&_&&ze.buffers.depth.setReversed(!0),ie=X.createFramebuffer(),B=X.createFramebuffer(),te=X.createFramebuffer(),Gt=new WM(X),ut=new d2,mt=new A2(X,ot,ze,ut,It,Ie,Gt),O=new zM(N),C=new jb(X),De=new RM(X,C),se=new GM(X,C,Gt,De),Re=new jM(X,se,C,De,Gt),W=new XM(X,It,mt),ge=new LM(ut),be=new h2(N,O,ot,It,De,ge),Oe=new N2(N,ut),Ve=new p2,me=new b2(ot),V=new AM(N,O,ze,Re,S,h),Ue=new w2(N,Re,It),tt=new F2(X,Gt,It,ze),H=new CM(X,ot,Gt),Le=new VM(X,ot,Gt),Gt.programs=be.programs,N.capabilities=It,N.extensions=ot,N.properties=ut,N.renderLists=Ve,N.shadowMap=Ue,N.state=ze,N.info=Gt}T!==qn&&(G=new YM(T,t.width,t.height,c,r,s));const Te=new I2(N,X);this.xr=Te,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const x=ot.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=ot.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(x){x!==void 0&&(oe=x,this.setSize(Be,Je,!1))},this.getSize=function(x){return x.set(Be,Je)},this.setSize=function(x,z,J=!0){if(Te.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=x,Je=z,t.width=Math.floor(x*oe),t.height=Math.floor(z*oe),J===!0&&(t.style.width=x+"px",t.style.height=z+"px"),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,x,z)},this.getDrawingBufferSize=function(x){return x.set(Be*oe,Je*oe).floor()},this.setDrawingBufferSize=function(x,z,J){Be=x,Je=z,oe=J,t.width=Math.floor(x*J),t.height=Math.floor(z*J),this.setViewport(0,0,x,z)},this.setEffects=function(x){if(T===qn){xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let z=0;z<x.length;z++)if(x[z].isOutputPass===!0){ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(ye)},this.getViewport=function(x){return x.copy(lt)},this.setViewport=function(x,z,J,Q){x.isVector4?lt.set(x.x,x.y,x.z,x.w):lt.set(x,z,J,Q),ze.viewport(ye.copy(lt).multiplyScalar(at()).round())},this.getScissor=function(x){return x.copy(ce)},this.setScissor=function(x,z,J,Q){x.isVector4?ce.set(x.x,x.y,x.z,x.w):ce.set(x,z,J,Q),ze.scissor(Ye.copy(ce).multiplyScalar(at()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(x){ze.setScissorTest(Ee=x)},this.setOpaqueSort=function(x){Pe=x},this.setTransparentSort=function(x){Ft=x},this.getClearColor=function(x){return x.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(x=!0,z=!0,J=!0){let Q=0;if(x){let ne=!1;if(Me!==null){const Ge=Me.texture.format;ne=y.has(Ge)}if(ne){const Ge=Me.texture.type,Ze=b.has(Ge),Ne=V.getClearColor(),We=V.getClearAlpha(),nt=Ne.r,pt=Ne.g,w=Ne.b;Ze?(L[0]=nt,L[1]=pt,L[2]=w,L[3]=We,X.clearBufferuiv(X.COLOR,0,L)):(U[0]=nt,U[1]=pt,U[2]=w,U[3]=We,X.clearBufferiv(X.COLOR,0,U))}else Q|=X.COLOR_BUFFER_BIT}z&&(Q|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Q|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&X.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),Y=x},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",bt,!1),t.removeEventListener("webglcontextcreationerror",je,!1),V.dispose(),Ve.dispose(),me.dispose(),mt.dispose(),ut.dispose(),O.dispose(),Re.dispose(),se.dispose(),De.dispose(),tt.dispose(),be.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",fr),Te.removeEventListener("sessionend",pr),En.stop()};function qe(x){x.preventDefault(),xo("WebGLRenderer: Context Lost."),q=!0}function bt(){xo("WebGLRenderer: Context Restored."),q=!1;const x=Gt.autoReset,z=Ue.enabled,J=Ue.autoUpdate,Q=Ue.needsUpdate,ne=Ue.type;_t(),Gt.autoReset=x,Ue.enabled=z,Ue.autoUpdate=J,Ue.needsUpdate=Q,Ue.type=ne}function je(x){xt("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function wt(x){const z=x.target;z.removeEventListener("dispose",wt),Vt(z)}function Vt(x){Cn(x),ut.remove(x)}function Cn(x){const z=ut.get(x).programs;z!==void 0&&(z.forEach(function(J){be.releaseProgram(J)}),x.isShaderMaterial&&be.releaseShaderCache(x))}this.renderBufferDirect=function(x,z,J,Q,ne,Ge){z===null&&(z=Et);const Ze=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Ne=yn(x,z,J,Q,ne);ze.setMaterial(Q,Ze);let We=J.index,nt=1;if(Q.wireframe===!0){if(We=se.getWireframeAttribute(J),We===void 0)return;nt=2}const pt=J.drawRange,w=J.attributes.position;let He=pt.start*nt,Dt=(pt.start+pt.count)*nt;Ge!==null&&(He=Math.max(He,Ge.start*nt),Dt=Math.min(Dt,(Ge.start+Ge.count)*nt)),We!==null?(He=Math.max(He,0),Dt=Math.min(Dt,We.count)):w!=null&&(He=Math.max(He,0),Dt=Math.min(Dt,w.count));const Zt=Dt-He;if(Zt<0||Zt===1/0)return;De.setup(ne,Q,Ne,J,We);let Ot,Wt=H;if(We!==null&&(Ot=C.get(We),Wt=Le,Wt.setIndex(Ot)),ne.isMesh)Q.wireframe===!0?(ze.setLineWidth(Q.wireframeLinewidth*at()),Wt.setMode(X.LINES)):Wt.setMode(X.TRIANGLES);else if(ne.isLine){let mn=Q.linewidth;mn===void 0&&(mn=1),ze.setLineWidth(mn*at()),ne.isLineSegments?Wt.setMode(X.LINES):ne.isLineLoop?Wt.setMode(X.LINE_LOOP):Wt.setMode(X.LINE_STRIP)}else ne.isPoints?Wt.setMode(X.POINTS):ne.isSprite&&Wt.setMode(X.TRIANGLES);if(ne.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))Wt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{const mn=ne._multiDrawStarts,st=ne._multiDrawCounts,bn=ne._multiDrawCount,kt=We?C.get(We).bytesPerElement:1,Ni=ut.get(Q).currentProgram.getUniforms();for(let _n=0;_n<bn;_n++)Ni.setValue(X,"_gl_DrawID",_n),Wt.render(mn[_n]/kt,st[_n])}else if(ne.isInstancedMesh)Wt.renderInstances(He,Zt,ne.count);else if(J.isInstancedBufferGeometry){const mn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,st=Math.min(J.instanceCount,mn);Wt.renderInstances(He,Zt,st)}else Wt.render(He,Zt)};function Di(x,z,J,Q){Y!==null&&x.isNodeMaterial&&Y.setObject(Q,x),Xe===!0&&ge.setState(x,J,!1),x.transparent===!0&&x.side===Vn&&x.forceSinglePass===!1?(x.side=Wn,x.needsUpdate=!0,Bn(x,z,Q),x.side=cr,x.needsUpdate=!0,Bn(x,z,Q),x.side=Vn):Bn(x,z,Q)}this.compile=function(x,z,J=null){J===null&&(J=x),Y!==null&&Y.renderStart(x,z,J),R=me.get(J),R.init(z),D.push(R),J.traverseVisible(function(ne){ne.isLight&&ne.layers.test(z.layers)&&(R.pushLight(ne),ne.castShadow&&R.pushShadow(ne))}),x!==J&&x.traverseVisible(function(ne){ne.isLight&&ne.layers.test(z.layers)&&(R.pushLight(ne),ne.castShadow&&R.pushShadow(ne))}),R.setupLights(),Y!==null&&Y.updateLights(R.state.lightsArray),et=this.localClippingEnabled,Xe=ge.init(this.clippingPlanes,et),Xe===!0&&ge.setGlobalState(this.clippingPlanes,z),Y!==null&&Ue.render(R.state.shadowsArray,J,z);const Q=new Set;return x.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;const Ge=ne.material;if(Ge)if(Array.isArray(Ge))for(let Ze=0;Ze<Ge.length;Ze++){const Ne=Ge[Ze];Di(Ne,J,z,ne),Q.add(Ne)}else Di(Ge,J,z,ne),Q.add(Ge)}),R=D.pop(),Y!==null&&Y.renderEnd(),Q},this.compileAsync=function(x,z,J=null){const Q=this.compile(x,z,J);return new Promise(ne=>{function Ge(){if(Q.forEach(function(Ze){const We=ut.get(Ze).currentProgram;(We===void 0||We.isReady())&&Q.delete(Ze)}),Q.size===0){ne(x);return}setTimeout(Ge,10)}ot.get("KHR_parallel_shader_compile")!==null?Ge():setTimeout(Ge,10)})};let Yi=null;function Ms(x){Yi&&Yi(x)}function fr(){En.stop()}function pr(){En.start()}const En=new Gf;En.setAnimationLoop(Ms),typeof self<"u"&&En.setContext(self),this.setAnimationLoop=function(x){Yi=x,Te.setAnimationLoop(x),x===null?En.stop():En.start()},Te.addEventListener("sessionstart",fr),Te.addEventListener("sessionend",pr),this.render=function(x,z){if(z!==void 0&&z.isCamera!==!0){xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;Y!==null&&Y.renderStart(x,z);const J=Te.enabled===!0&&Te.isPresenting===!0,Q=G!==null&&(Me===null||J)&&G.begin(N,Me);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(z),z=Te.getCamera()),x.isScene===!0&&x.onBeforeRender(N,x,z,Me),R=me.get(x,D.length),R.init(z),R.state.textureUnits=mt.getTextureUnits(),D.push(R),_e.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Qe.setFromArrayCamera(z):he.setFromProjectionMatrix(_e,ui,z.reversedDepth),et=this.localClippingEnabled,Xe=ge.init(this.clippingPlanes,et),F=Ve.get(x,E.length),F.init(),E.push(F),this.info.render.frame++,Te.enabled===!0&&Te.isPresenting===!0){const Ze=N.xr.getDepthSensingMesh();Ze!==null&&Ki(Ze,z,-1/0,N.sortObjects)}Ki(x,z,0,N.sortObjects),F.finish(),Y!==null&&Y.updateLights(R.state.lightsArray),N.sortObjects===!0&&F.sort(Pe,Ft),Ke=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,Ke&&V.addToRenderList(F,x),this.info.autoReset===!0&&this.info.reset(),Xe===!0&&ge.beginShadows();const ne=R.state.shadowsArray;if(Ue.render(ne,x,z),Xe===!0&&ge.endShadows(),(Q&&G.hasRenderPass())===!1){const Ze=F.opaque,Ne=F.transmissive;if(R.setupLights(),z.isArrayCamera){const We=z.cameras;if(Ne.length>0)for(let nt=0,pt=We.length;nt<pt;nt++){const w=We[nt];Or(Ze,Ne,x,w)}Ke&&V.render(x);for(let nt=0,pt=We.length;nt<pt;nt++){const w=We[nt];Ur(F,x,w,w.viewport)}}else Ne.length>0&&Or(Ze,Ne,x,z),Ke&&V.render(x),Ur(F,x,z)}Me!==null&&re===0&&(mt.updateMultisampleRenderTarget(Me),mt.updateRenderTargetMipmap(Me)),Q&&G.end(N),x.isScene===!0&&x.onAfterRender(N,x,z),De.resetDefaultState(),ue=-1,pe=null,D.pop(),D.length>0?(R=D[D.length-1],mt.setTextureUnits(R.state.textureUnits),Xe===!0&&ge.setGlobalState(N.clippingPlanes,R.state.camera)):R=null,E.pop(),E.length>0?F=E[E.length-1]:F=null,Y!==null&&Y.renderEnd()};function Ki(x,z,J,Q){if(x.visible===!1)return;if(x.layers.test(z.layers)){if(x.isGroup)J=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(z);else if(x.isLight)R.pushLight(x),x.castShadow&&R.pushShadow(x);else if(x.isSprite){const Ze=z.isArrayCamera?Qe:he;if(!x.frustumCulled||x.intersectsFrustum(Ze)){Q&&gt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(_e);const Ne=Re.update(x),We=x.material;We.visible&&F.push(x,Ne,We,J,gt.z,null,z)}}else if(x.isMesh||x.isLine||x.isPoints){const Ze=z.isArrayCamera?Qe:he;if(!x.frustumCulled||x.intersectsFrustum(Ze)){const Ne=Re.update(x),We=x.material;if(Q&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),gt.copy(x.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),gt.copy(Ne.boundingSphere.center)),gt.applyMatrix4(x.matrixWorld).applyMatrix4(_e)),Array.isArray(We)){const nt=Ne.groups;for(let pt=0,w=nt.length;pt<w;pt++){const He=nt[pt],Dt=We[He.materialIndex];Dt&&Dt.visible&&F.push(x,Ne,Dt,J,gt.z,He,z)}}else We.visible&&F.push(x,Ne,We,J,gt.z,null,z)}}}const Ge=x.children;for(let Ze=0,Ne=Ge.length;Ze<Ne;Ze++)Ki(Ge[Ze],z,J,Q)}function Ur(x,z,J,Q){const{opaque:ne,transmissive:Ge,transparent:Ze}=x;R.setupLightsView(J),Xe===!0&&ge.setGlobalState(N.clippingPlanes,J),Q&&ze.viewport(ye.copy(Q)),ne.length>0&&Ut(ne,z,J),Ge.length>0&&Ut(Ge,z,J),Ze.length>0&&Ut(Ze,z,J),ze.buffers.depth.setTest(!0),ze.buffers.depth.setMask(!0),ze.buffers.color.setMask(!0),ze.setPolygonOffset(!1)}function Or(x,z,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[Q.id]===void 0){const He=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[Q.id]=new di(1,1,{generateMipmaps:!0,type:He?Ci:qn,minFilter:wi,samples:Math.max(4,It.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Nt.workingColorSpace})}const Ge=R.state.transmissionRenderTarget[Q.id],Ze=Q.viewport||ye;Ge.setSize(Ze.z*N.transmissionResolutionScale,Ze.w*N.transmissionResolutionScale);const Ne=N.getRenderTarget(),We=N.getActiveCubeFace(),nt=N.getActiveMipmapLevel();N.setRenderTarget(Ge),N.getClearColor(ee),Se=N.getClearAlpha(),Se<1&&N.setClearColor(16777215,.5),N.clear(),Ke&&V.render(J);const pt=N.toneMapping;N.toneMapping=ji;const w=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),R.setupLightsView(Q),Xe===!0&&ge.setGlobalState(N.clippingPlanes,Q),Ut(x,J,Q),mt.updateMultisampleRenderTarget(Ge),mt.updateRenderTargetMipmap(Ge),ot.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Dt=0,Zt=z.length;Dt<Zt;Dt++){const Ot=z[Dt],{object:Wt,geometry:mn,material:st,group:bn}=Ot;if(st.side===Vn&&Wt.layers.test(Q.layers)){const kt=st.side;st.side=Wn,st.needsUpdate=!0,kr(Wt,J,Q,mn,st,bn),st.side=kt,st.needsUpdate=!0,He=!0}}He===!0&&(mt.updateMultisampleRenderTarget(Ge),mt.updateRenderTargetMipmap(Ge))}N.setRenderTarget(Ne,We,nt),N.setClearColor(ee,Se),w!==void 0&&(Q.viewport=w),N.toneMapping=pt}function Ut(x,z,J){const Q=z.isScene===!0?z.overrideMaterial:null;for(let ne=0,Ge=x.length;ne<Ge;ne++){const Ze=x[ne],{object:Ne,geometry:We,group:nt}=Ze;let pt=Ze.material;pt.allowOverride===!0&&Q!==null&&(pt=Q),Ne.layers.test(J.layers)&&kr(Ne,z,J,We,pt,nt)}}function kr(x,z,J,Q,ne,Ge){Y!==null&&ne.isNodeMaterial&&Y.setObject(x,ne),x.onBeforeRender(N,z,J,Q,ne,Ge),x.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),ne.onBeforeRender(N,z,J,Q,x,Ge),ne.transparent===!0&&ne.side===Vn&&ne.forceSinglePass===!1?(ne.side=Wn,ne.needsUpdate=!0,N.renderBufferDirect(J,z,Q,ne,x,Ge),ne.side=cr,ne.needsUpdate=!0,N.renderBufferDirect(J,z,Q,ne,x,Ge),ne.side=Vn):N.renderBufferDirect(J,z,Q,ne,x,Ge),x.onAfterRender(N,z,J,Q,ne,Ge)}function mr(x){let z=0;for(const J of x)J.texture!==null&&z++;return z}function Bn(x,z,J){z.isScene!==!0&&(z=Et);const Q=ut.get(x),ne=R.state.lights,Ge=R.state.shadowsArray,Ze=ne.state.version,Ne=be.getParameters(x,ne.state,Ge,z,J,R.state.lightProbeGridArray),We=be.getProgramCacheKey(Ne);let nt=Q.programs;Q.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?z.environment:null,Q.fog=z.fog;const pt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;Q.envMap=O.get(x.envMap||Q.environment,pt),Q.envMapRotation=Q.environment!==null&&x.envMap===null?z.environmentRotation:x.envMapRotation,nt===void 0&&(x.addEventListener("dispose",wt),nt=new Map,Q.programs=nt,Q.programVariants=new Map);let w=nt.get(We);if(w!==void 0){if(Q.currentProgram===w&&Q.lightsStateVersion===Ze)return gr(x,Ne),w}else Ne.uniforms=be.getUniforms(x),Y!==null&&x.isNodeMaterial&&Y.build(x,J,Ne),x.onBeforeCompile(Ne,N),w=be.acquireProgram(Ne,We),nt.set(We,w),Q.uniforms=Ne.uniforms;const He=Q.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(He.clippingPlanes=ge.uniform),gr(x,Ne),Q.needsLights=Z(x),Q.lightsStateVersion=Ze,Q.needsLights&&(He.ambientLightColor.value=ne.state.ambient,He.lightProbe.value=ne.state.probe,He.sunLights.value=ne.state.sun,He.sunLightShadows.value=ne.state.sunShadow,He.directionalLights.value=ne.state.directional,He.directionalLightShadows.value=ne.state.directionalShadow,He.spotLights.value=ne.state.spot,He.spotLightShadows.value=ne.state.spotShadow,He.rectAreaLights.value=ne.state.rectArea,He.ltc_1.value=ne.state.rectAreaLTC1,He.ltc_2.value=ne.state.rectAreaLTC2,He.pointLights.value=ne.state.point,He.pointLightShadows.value=ne.state.pointShadow,He.hemisphereLights.value=ne.state.hemi,He.sunShadowMatrix.value=ne.state.sunShadowMatrix,He.sunShadowCascade.value=ne.state.sunShadowCascade,He.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,He.spotLightMatrix.value=ne.state.spotLightMatrix,He.spotLightMap.value=ne.state.spotLightMap,He.pointShadowMatrix.value=ne.state.pointShadowMatrix),Q.numLightProbeGrids=mr(R.state.lightProbeGridArray),Q.currentProgram=w,Q.uniformsList=null,w}function _r(x,z,J,Q,ne){const Ge=ut.get(x),Ze=Ge.currentProgram.id+","+Q+","+ne;let Ne=Ge.programVariants.get(Ze);return Ne===void 0?(Ne=Bn(x,z,J),Ge.programVariants.set(Ze,Ne)):(Ge.currentProgram=Ne,Ge.uniformsList=null,Ge.outputColorSpace=Q,Ge.toneMapping=ne),Ne}function ii(x){if(x.uniformsList===null){const z=x.currentProgram.getUniforms();x.uniformsList=ho.seqWithValue(z.seq,x.uniforms)}return x.uniformsList}function gr(x,z){const J=ut.get(x);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.batchingColor=z.batchingColor,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.instancingMorph=z.instancingMorph,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function yn(x,z,J,Q,ne){z.isScene!==!0&&(z=Et),mt.resetTextureUnits();const Ge=z.fog,Ze=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?z.environment:null,Ne=Me===null?N.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:Nt.workingColorSpace,We=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,nt=O.get(Q.envMap||Ze,We),pt=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,w=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),He=!!J.morphAttributes.position,Dt=!!J.morphAttributes.normal,Zt=!!J.morphAttributes.color;let Ot=ji;Q.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(Ot=N.toneMapping);const Wt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,mn=Wt!==void 0?Wt.length:0,st=ut.get(Q),bn=R.state.lights;if(Xe===!0&&(et===!0||x!==pe)){const ct=x===pe&&Q.id===ue;ge.setState(Q,x,ct)}let kt=!1,Ni=!1;Q.version===st.__version?st.needsLights&&st.lightsStateVersion!==bn.state.version||ne.isBatchedMesh&&st.batching===!1||!ne.isBatchedMesh&&st.batching===!0||ne.isBatchedMesh&&st.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&st.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&st.instancing===!1||!ne.isInstancedMesh&&st.instancing===!0||ne.isSkinnedMesh&&st.skinning===!1||!ne.isSkinnedMesh&&st.skinning===!0||ne.isInstancedMesh&&st.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&st.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&st.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&st.instancingMorph===!1&&ne.morphTexture!==null||st.envMap!==nt||Q.fog===!0&&st.fog!==Ge||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==ge.numPlanes||st.numIntersection!==ge.numIntersection)||st.vertexAlphas!==pt||st.vertexTangents!==w||st.morphTargets!==He||st.morphNormals!==Dt||st.morphColors!==Zt||st.morphTargetsCount!==mn||st.numLightProbeGrids!==mr(R.state.lightProbeGridArray)?kt=!0:(st.outputColorSpace!==Ne||st.toneMapping!==Ot)&&(Ni=!0):(kt=!0,st.__version=Q.version);let _n=st.currentProgram;(kt===!0||Ni===!0)&&(_n=Ni===!0?_r(Q,z,ne,Ne,Ot):Bn(Q,z,ne),Y&&Q.isNodeMaterial&&Y.onUpdateProgram(Q,_n,st));let Br=!1,qt=!1,zn=!1;const Tt=_n.getUniforms(),tn=st.uniforms;if(ze.useProgram(_n.program)&&(Br=!0,qt=!0,zn=!0),Q.id!==ue&&(ue=Q.id,qt=!0),Br||pe!==x){ze.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),Tt.setValue(X,"projectionMatrix",x.projectionMatrix),Tt.setValue(X,"viewMatrix",x.matrixWorldInverse);const sn=Tt.map.cameraPosition;sn!==void 0&&sn.setValue(X,rt.setFromMatrixPosition(x.matrixWorld)),It.logarithmicDepthBuffer&&Tt.setValue(X,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Tt.setValue(X,"isOrthographic",x.isOrthographicCamera===!0),pe!==x&&(pe=x,qt=!0,zn=!0)}if(st.needsLights&&(bn.state.sunShadowMap.length>0&&Tt.setValue(X,"sunShadowMap",bn.state.sunShadowMap,mt),bn.state.directionalShadowMap.length>0&&Tt.setValue(X,"directionalShadowMap",bn.state.directionalShadowMap,mt),bn.state.spotShadowMap.length>0&&Tt.setValue(X,"spotShadowMap",bn.state.spotShadowMap,mt),bn.state.pointShadowMap.length>0&&Tt.setValue(X,"pointShadowMap",bn.state.pointShadowMap,mt)),ne.isSkinnedMesh){Tt.setOptional(X,ne,"bindMatrix"),Tt.setOptional(X,ne,"bindMatrixInverse");const ct=ne.skeleton;ct&&(ct.boneTexture===null&&ct.computeBoneTexture(),Tt.setValue(X,"boneTexture",ct.boneTexture,mt))}ne.isBatchedMesh&&(Tt.setOptional(X,ne,"batchingTexture"),Tt.setValue(X,"batchingTexture",ne._matricesTexture,mt),Tt.setOptional(X,ne,"batchingIdTexture"),Tt.setValue(X,"batchingIdTexture",ne._indirectTexture,mt),Tt.setOptional(X,ne,"batchingColorTexture"),ne._colorsTexture!==null&&Tt.setValue(X,"batchingColorTexture",ne._colorsTexture,mt));const xn=J.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&W.update(ne,J,_n),(qt||st.receiveShadow!==ne.receiveShadow)&&(st.receiveShadow=ne.receiveShadow,Tt.setValue(X,"receiveShadow",ne.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&z.environment!==null&&(tn.envMapIntensity.value=z.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=O2()),qt){if(Tt.setValue(X,"toneMappingExposure",N.toneMappingExposure),st.needsLights&&j(tn,zn),Ge&&Q.fog===!0&&Oe.refreshFogUniforms(tn,Ge),Oe.refreshMaterialUniforms(tn,Q,oe,Je,R.state.transmissionRenderTarget[x.id]),st.needsLights&&st.numLightProbeGrids>0){const ct=I;let sn=0;for(const nn of R.state.lightProbeGridArray)nn.texture!==null&&(ct.textures[sn]=nn.texture,ct.min[sn]=nn.boundingBox.min,ct.max[sn]=nn.boundingBox.max,ct.resolution[sn]=nn.resolution,sn++);for(const nn in ct)ct[nn].length=sn;tn.probesSH.value=ct.textures,tn.probesMin.value=ct.min,tn.probesMax.value=ct.max,tn.probesResolution.value=ct.resolution}ho.upload(X,ii(st),tn,mt)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ho.upload(X,ii(st),tn,mt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Tt.setValue(X,"center",ne.center),Tt.setValue(X,"modelViewMatrix",ne.modelViewMatrix),Tt.setValue(X,"normalMatrix",ne.normalMatrix),Tt.setValue(X,"modelMatrix",ne.matrixWorld),Q.uniformsGroups!==void 0){const ct=Q.uniformsGroups;for(let sn=0,nn=ct.length;sn<nn;sn++){const Es=ct[sn];tt.update(Es,_n),tt.bind(Es,_n)}}return _n}function j(x,z){x.ambientLightColor.needsUpdate=z,x.lightProbe.needsUpdate=z,x.sunLights.needsUpdate=z,x.sunLightShadows.needsUpdate=z,x.directionalLights.needsUpdate=z,x.directionalLightShadows.needsUpdate=z,x.pointLights.needsUpdate=z,x.pointLightShadows.needsUpdate=z,x.spotLights.needsUpdate=z,x.spotLightShadows.needsUpdate=z,x.rectAreaLights.needsUpdate=z,x.hemisphereLights.needsUpdate=z}function Z(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return re},this.getRenderTarget=function(){return Me},this.setRenderTargetTextures=function(x,z,J){const Q=ut.get(x);Q.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ut.get(x.texture).__webglTexture=z,ut.get(x.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:J,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,z){const J=ut.get(x);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(x,z=0,J=0){Me=x,le=z,re=J;let Q=null,ne=!1,Ge=!1;if(x){const Ne=ut.get(x);if(Ne.__useDefaultFramebuffer!==void 0){ze.bindFramebuffer(X.FRAMEBUFFER,Ne.__webglFramebuffer),ye.copy(x.viewport),Ye.copy(x.scissor),it=x.scissorTest,ze.viewport(ye),ze.scissor(Ye),ze.setScissorTest(it),ue=-1;return}else if(Ne.__webglFramebuffer===void 0)mt.setupRenderTarget(x);else if(Ne.__hasExternalTextures)mt.rebindTextures(x,ut.get(x.texture).__webglTexture,ut.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const pt=x.depthTexture;if(Ne.__boundDepthTexture!==pt){if(pt!==null&&ut.has(pt)&&(x.width!==pt.image.width||x.height!==pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(x)}}const We=x.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ge=!0);const nt=ut.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(nt[z])?Q=nt[z][J]:Q=nt[z],ne=!0):x.samples>0&&mt.useMultisampledRTT(x)===!1?Q=ut.get(x).__webglMultisampledFramebuffer:Array.isArray(nt)?Q=nt[J]:Q=nt,ye.copy(x.viewport),Ye.copy(x.scissor),it=x.scissorTest}else ye.copy(lt).multiplyScalar(oe).floor(),Ye.copy(ce).multiplyScalar(oe).floor(),it=Ee;if(J!==0&&(Q=ie),ze.bindFramebuffer(X.FRAMEBUFFER,Q)&&ze.drawBuffers(x,Q),ze.viewport(ye),ze.scissor(Ye),ze.setScissorTest(it),ne){const Ne=ut.get(x.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ne.__webglTexture,J)}else if(Ge){const Ne=z;for(let We=0;We<x.textures.length;We++){const nt=ut.get(x.textures[We]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+We,nt.__webglTexture,J,Ne)}}else if(x!==null&&J!==0){const Ne=ut.get(x.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ne.__webglTexture,J)}ue=-1};function de(x){const z=ut.get(x);return(z.__readFormat!==x.format||z.__readType!==x.type)&&(z.__readFormat=x.format,z.__readType=x.type,z.__formatReadable=It.textureFormatReadable(x.format),z.__typeReadable=It.textureTypeReadable(x.type)),z}this.readRenderTargetPixels=function(x,z,J,Q,ne,Ge,Ze,Ne=0){if(!(x&&x.isWebGLRenderTarget)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=ut.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ze!==void 0&&(We=We[Ze],Array.isArray(We)&&(We=We[0])),We){ze.bindFramebuffer(X.FRAMEBUFFER,We);try{const nt=x.textures[Ne],pt=nt.format,w=nt.type;x.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ne);const He=de(nt);if(He.__formatReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=x.width-Q&&J>=0&&J<=x.height-ne&&X.readPixels(z,J,Q,ne,Ie.convert(pt),Ie.convert(w),Ge)}finally{const nt=Me!==null?ut.get(Me).__webglFramebuffer:null;ze.bindFramebuffer(X.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(x,z,J,Q,ne,Ge,Ze,Ne=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=ut.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ze!==void 0&&(We=We[Ze],Array.isArray(We)&&(We=We[0])),We)if(z>=0&&z<=x.width-Q&&J>=0&&J<=x.height-ne){ze.bindFramebuffer(X.FRAMEBUFFER,We);const nt=x.textures[Ne],pt=nt.format,w=nt.type;x.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ne);const He=de(nt);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Dt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Dt),X.bufferData(X.PIXEL_PACK_BUFFER,Ge.byteLength,X.STREAM_READ),X.readPixels(z,J,Q,ne,Ie.convert(pt),Ie.convert(w),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);const Zt=Me!==null?ut.get(Me).__webglFramebuffer:null;ze.bindFramebuffer(X.FRAMEBUFFER,Zt);const Ot=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await cy(X,Ot,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Dt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ge),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Dt),X.deleteSync(Ot),Ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,z=null,J=0){const Q=Math.pow(2,-J),ne=Math.floor(x.image.width*Q),Ge=Math.floor(x.image.height*Q),Ze=z!==null?z.x:0,Ne=z!==null?z.y:0;mt.setTexture2D(x,0),X.copyTexSubImage2D(X.TEXTURE_2D,J,0,0,Ze,Ne,ne,Ge),ze.unbindTexture()},this.copyTextureToTexture=function(x,z,J=null,Q=null,ne=0,Ge=0){let Ze,Ne,We,nt,pt,w,He,Dt,Zt;const Ot=x.isCompressedTexture?x.mipmaps[Ge]:x.image;if(J!==null)Ze=J.max.x-J.min.x,Ne=J.max.y-J.min.y,We=J.isBox3?J.max.z-J.min.z:1,nt=J.min.x,pt=J.min.y,w=J.isBox3?J.min.z:0;else{const Tt=Math.pow(2,-ne);Ze=Math.floor(Ot.width*Tt),Ne=Math.floor(Ot.height*Tt),x.isDataArrayTexture?We=Ot.depth:x.isData3DTexture?We=Math.floor(Ot.depth*Tt):We=1,nt=0,pt=0,w=0}Q!==null?(He=Q.x,Dt=Q.y,Zt=Q.z):(He=0,Dt=0,Zt=0);const Wt=Ie.convert(z.format),mn=Ie.convert(z.type);let st;z.isData3DTexture?(mt.setTexture3D(z,0),st=X.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(mt.setTexture2DArray(z,0),st=X.TEXTURE_2D_ARRAY):(mt.setTexture2D(z,0),st=X.TEXTURE_2D),ze.activeTexture(X.TEXTURE0),ze.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,z.flipY),ze.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ze.pixelStorei(X.UNPACK_ALIGNMENT,z.unpackAlignment);const bn=ze.getParameter(X.UNPACK_ROW_LENGTH),kt=ze.getParameter(X.UNPACK_IMAGE_HEIGHT),Ni=ze.getParameter(X.UNPACK_SKIP_PIXELS),_n=ze.getParameter(X.UNPACK_SKIP_ROWS),Br=ze.getParameter(X.UNPACK_SKIP_IMAGES);ze.pixelStorei(X.UNPACK_ROW_LENGTH,Ot.width),ze.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ot.height),ze.pixelStorei(X.UNPACK_SKIP_PIXELS,nt),ze.pixelStorei(X.UNPACK_SKIP_ROWS,pt),ze.pixelStorei(X.UNPACK_SKIP_IMAGES,w);const qt=x.isDataArrayTexture||x.isData3DTexture,zn=z.isDataArrayTexture||z.isData3DTexture;if(x.isDepthTexture){const Tt=ut.get(x),tn=ut.get(z),xn=ut.get(Tt.__renderTarget),ct=ut.get(tn.__renderTarget);ze.bindFramebuffer(X.READ_FRAMEBUFFER,xn.__webglFramebuffer),ze.bindFramebuffer(X.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let sn=0;sn<We;sn++)qt&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ut.get(x).__webglTexture,ne,w+sn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ut.get(z).__webglTexture,Ge,Zt+sn)),X.blitFramebuffer(nt,pt,nt+Ze,pt+Ne,He,Dt,He+Ze,Dt+Ne,X.DEPTH_BUFFER_BIT,X.NEAREST);ze.bindFramebuffer(X.READ_FRAMEBUFFER,null),ze.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(ne!==0||x.isRenderTargetTexture||ut.has(x)){const Tt=ut.get(x),tn=ut.get(z);ze.bindFramebuffer(X.READ_FRAMEBUFFER,B),ze.bindFramebuffer(X.DRAW_FRAMEBUFFER,te);for(let xn=0;xn<We;xn++)qt?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Tt.__webglTexture,ne,w+xn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Tt.__webglTexture,ne),zn?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,tn.__webglTexture,Ge,Zt+xn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,tn.__webglTexture,Ge),ne!==0?X.blitFramebuffer(nt,pt,nt+Ze,pt+Ne,He,Dt,He+Ze,Dt+Ne,X.COLOR_BUFFER_BIT,X.NEAREST):zn?X.copyTexSubImage3D(st,Ge,He,Dt,Zt+xn,nt,pt,Ze,Ne):X.copyTexSubImage2D(st,Ge,He,Dt,nt,pt,Ze,Ne);ze.bindFramebuffer(X.READ_FRAMEBUFFER,null),ze.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else zn?x.isDataTexture||x.isData3DTexture?X.texSubImage3D(st,Ge,He,Dt,Zt,Ze,Ne,We,Wt,mn,Ot.data):z.isCompressedArrayTexture?X.compressedTexSubImage3D(st,Ge,He,Dt,Zt,Ze,Ne,We,Wt,Ot.data):X.texSubImage3D(st,Ge,He,Dt,Zt,Ze,Ne,We,Wt,mn,Ot):x.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ge,He,Dt,Ze,Ne,Wt,mn,Ot.data):x.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ge,He,Dt,Ot.width,Ot.height,Wt,Ot.data):X.texSubImage2D(X.TEXTURE_2D,Ge,He,Dt,Ze,Ne,Wt,mn,Ot);ze.pixelStorei(X.UNPACK_ROW_LENGTH,bn),ze.pixelStorei(X.UNPACK_IMAGE_HEIGHT,kt),ze.pixelStorei(X.UNPACK_SKIP_PIXELS,Ni),ze.pixelStorei(X.UNPACK_SKIP_ROWS,_n),ze.pixelStorei(X.UNPACK_SKIP_IMAGES,Br),Ge===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&X.generateMipmap(st),ze.unbindTexture()},this.initRenderTarget=function(x){ut.get(x).__webglFramebuffer===void 0&&mt.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?mt.setTextureCube(x,0):x.isData3DTexture?mt.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?mt.setTexture2DArray(x,0):mt.setTexture2D(x,0),ze.unbindTexture()},this.resetState=function(){le=0,re=0,Me=null,ze.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}}const Ar={1:{home:[-1.77137,-1.2684,.68848,.87658,.00144],flipAbove:[1.8229,-.9925,1.6231,-1.6581,.0495],pickCells:[{cell:15,x:-1.15,y:-.16,yaw:6,tcp:[-1.1755,-.1442,.56],potPick:[.006,.5142,.147,.9095,2.6432],potAbove:[.006,-.1428,-.3233,1.6581,2.6432]},{cell:23,x:-1.15,y:0,yaw:7.1,tcp:[-1.16,.0283,.56],potPick:[.6854,.969,-.667,1.2689,2.6432],potAbove:[.6854,.2546,-.7929,1.6581,2.6432]},{cell:7,x:-1.15,y:-.32,yaw:4.9,tcp:[-1.1798,-.3233,.56],potPick:[-.659,1.3052,-1.2885,1.551,2.6432],potAbove:[-.6591,.3576,-.9284,1.6581,2.6432]},{cell:14,x:-1.25,y:-.16,yaw:5.3,tcp:[-1.2747,-.144,.56],potPick:[.0051,1.3293,-1.2885,1.2945,2.6432],potAbove:[.005,.6391,-1.2885,1.5901,2.6432]},{cell:22,x:-1.25,y:0,yaw:6.4,tcp:[-1.2625,.0261,.5601],potPick:[.4992,1.3855,-1.2885,1.0097,2.6432],potAbove:[.4992,.7334,-1.2886,1.3264,2.6432]},{cell:6,x:-1.25,y:-.32,yaw:4.2,tcp:[-1.2783,-.3152,.5601],potPick:[-.4766,1.4073,-1.2885,.9218,2.6432],potAbove:[-.4766,.7617,-1.2885,1.25,2.6432]}],beltAbove:[1.85,-.8441,-.2308,1.6581,-.4984],beltPlace:[1.8501,-.6813,.186,1.6581,-.4984],beltDrop:[1.85009,-.69758,.14432,1.6581,-.4984]},2:{home:[-1.77137,-1.2684,.68848,.87658,.00144],pickHigh:[1.91986,-.918493,.050324,1.658063,1.648651],pick:[1.91986,-.319693,.545733,1.344756,1.619476],lift:[1.91986,-.918493,.050324,1.658063,1.648651],placeHigh:[.483635,-1.178724,-1.288484,-1.344478,.049387],place:[.483631,-1.437163,-1.288525,-1.365517,.049254]},3:{home:[-1.77123,-1.22499,.63603,.92015,-.00146],pickHigh:[.646042,.243519,-1.028475,1.658063,2.841206],pick:[.646058,.804887,-.996939,1.658063,2.841206],lift:[.646042,.243519,-1.028475,1.658063,2.841206],placeHigh:[.529778,-1.139645,-1.288515,-1.4976,.049179],place:[.52978,-1.418285,-1.288514,-1.503033,.049271]}},Lr=Object.freeze({scale:.36,beltZ:.64,inletX:-1,flipX:-.91,pivotZ:.66543335,hopperX:-1.45,hopperZ:.585,potZ:.95,gaugeX:-.46,scanX:-.11,pusherX:.54,pickupX:1.87,holdX:2.41,holdDropX:2.35,holdDropZ:.52,rejectY:-.27,reject2Y:-.27,reviewX:1.62,rejectDropX:.73,rejectDropY:-.27,rejectEndX:.73,rejectEndY:-1.67,reject2DropX:2.04,reject2DropY:-.27,reject2EndX:2.04,reject2EndY:-1.67,upsideDownOffset:.36*.14129645,cameraDistance:.45,fieldWidth:.22,calibrationSites:["cal_0","cal_1","cal_2","cal_3"],cameraNames:["gauge","top","oblique","bottom"]}),fo=Object.freeze(["a1_lift","a1_roll","a2_push","a3_x","a3_y"]),{beltZ:Qf,flipX:to,scanX:es,pusherX:Bs,holdDropX:zs,holdDropZ:B2,rejectY:ET,reviewX:Hs,gaugeX:nr,hopperX:wT,hopperZ:TT,rejectDropX:Pd,rejectDropY:Ld,rejectEndX:z2,rejectEndY:Rr,reject2DropX:H2,reject2DropY:G2,reject2EndX:V2,reject2EndY:W2}=Lr,Ac=Qf+Lr.upsideDownOffset,Tl=.655+Lr.upsideDownOffset,Qn=[0,1,0,0],Id=Object.fromEntries(fo.map(i=>[i,0])),X2=11,ln=.85,j2=.12,Rn=.55,q2=i=>[i,0,Qf,0],Hn=(i,e=0)=>[i,e,Ac,Math.PI],Dd=(i,e,t)=>i.map((n,r)=>n+(e[r]-n)*t),no=i=>i*i*(3-2*i),io=new K(0,1,0);function Y2(i,e,t,n={}){const r=n.beltSpeedMps??.22,s=n.returnSpeedMps??.55;if(!(Number.isFinite(r)&&r>0))throw Error("Invalid belt speed");const o=e.opt,c=o.timestep;if(o.delete?.(),!Number.isFinite(c)||c<=0)throw Error("Invalid MuJoCo timestep");function h(j,Z){const de=i.mj_name2id(e,i.mjtObj[j].value,Z);if(de<0)throw Error("Missing MuJoCo element: "+Z);return de}const d=Object.fromEntries(fo.map(j=>{const Z=h("mjOBJ_JOINT",j),de=h("mjOBJ_ACTUATOR",j+"_drive"),x=e.actuator_ctrlrange;return[j,{q:e.jnt_qposadr[Z],drive:de,min:x[2*de],max:x[2*de+1]}]})),f=Array.from({length:X2},(j,Z)=>{const de="crab"+String(Z).padStart(2,"0"),x=h("mjOBJ_JOINT",de+"_free");return{bodyId:h("mjOBJ_BODY",de),q:e.jnt_qposadr[x],v:e.jnt_dofadr[x]}}),m=Array(f.length).fill(null),_=new Set,g=[],S={...Id};let T="idle",y=null,b=null,L=[],U=null,I=0,F=0,R=null,E=null,D=null,G=null,N=null,q=0,Y=null,ie=null,B=null,te=!1,le=!1,re=!1;const Me=j=>t.qpos[d[j].q],ue=()=>Object.fromEntries(fo.map(j=>[j,Me(j)])),pe=(j,Z={})=>g.push({seq:g.length+1,time:t.time,id:y?.id??null,type:j,...Z});function ye(j){T=j,y&&(y.stage=j)}const Ye=["shoulder_pan","shoulder_lift","elbow_flex","wrist_flex","wrist_roll","gripper"],it=[1,2,3].map(j=>({drives:Ye.map(Z=>h("mjOBJ_ACTUATOR","r"+j+"_"+Z)),tip:h("mjOBJ_SITE","r"+j+"_tcp"),rollQ:e.jnt_qposadr[h("mjOBJ_JOINT","r"+j+"_wrist_roll")]})),ee={0:null,1:null,2:null},Se={0:null,1:null,2:null},Be={0:null,1:null,2:null},Je=[[...Ar[1].home,ln],[...Ar[2].home,ln],[...Ar[3].home,ln]];let oe=null,Pe=0,Ft=null,lt=[],ce=null,Ee=null,he=0,Qe=null,Xe=null,et=null,_e=null,rt=null,gt=nr,Et=[],Ke=null,at=null,X=0,ht=null,ot=null,It=null;const ze=[],Gt=[],ut=[],mt={},O=it.flatMap((j,Z)=>Ye.map((de,x)=>({name:"r"+(Z+1)+"_"+de,id:j.drives[x],q:e.jnt_qposadr[h("mjOBJ_JOINT","r"+(Z+1)+"_"+de)]})));function C(j){const Z=it[j].tip,de=Z*3,x=Z*9,z=t.site_xmat,J=t.site_xpos;return new St().set(z[x],z[x+1],z[x+2],J[de],z[x+3],z[x+4],z[x+5],J[de+1],z[x+6],z[x+7],z[x+8],J[de+2],0,0,0,1)}function se(j,Z){const[de,x,z,J]=Z.pose,Q=Z.orientation??new zt().setFromAxisAngle(new K(0,1,0),J).toArray(),ne=new St().compose(new K(de,x,z),new zt(...Q),new K(1,1,1));oe={sample:Z,i:j,relative:C(j).invert().multiply(ne)}}function Re(){if(oe){const{i:j,sample:Z,relative:de}=oe,x=C(j).multiply(de),z=new K,J=new zt;x.decompose(z,J,new K),Z.pose=[z.x,z.y,z.z,Z.pose[3]],Z.orientation=J.toArray()}if(Ft){const j=Ft.sample,Z=C(0).multiply(Ft.relative),de=new K,x=new zt;Z.decompose(de,x,new K),j.pose=[de.x,de.y,de.z,j.pose[3]],j.orientation=x.toArray()}if(It){const j=It.sample,Z=C(1).multiply(It.relative),de=new K,x=new zt;Z.decompose(de,x,new K),j.pose=[de.x,de.y,de.z,j.pose[3]],j.orientation=x.toArray()}}function be(j){const[Z,de,x,z]=j.pose,J=j.orientation??new zt().setFromAxisAngle(new K(0,1,0),z).toArray(),Q=new St().compose(new K(Z,de,x),new zt(...J),new K(1,1,1));It={sample:j,relative:C(1).invert().multiply(Q)}}function Oe(j){const[Z,de,x,z]=j.pose,J=j.orientation??new zt().setFromAxisAngle(new K(0,1,0),z).toArray(),Q=new St().compose(new K(Z,de,x),new zt(...J),new K(1,1,1));Ft={sample:j,relative:C(0).invert().multiply(Q)}}function Ve(j){return j===0?q2(to):Hn(j===1?Bs:Hs)}function me(j){if(T!=="manual"||oe)throw Error("請先放開蟹再轉工位");Pe=j,m[0]={id:"DEMO",bodyIndex:0,stage:"manual",pose:Ve(j)},V(),i.mj_forward(e,t)}function ge(j){if(T!=="manual")throw Error("請先切換手動模式");if(j){const Z=y??m[0],de=C(Pe).elements;if(Math.hypot(de[12]-Z.pose[0],de[13]-Z.pose[1],de[14]-Z.pose[2])>.065)throw Error("請先將夾爪移近蟹殼");oe||se(Pe,Z)}else{if(y&&(!oe||Math.abs(y.pose[1]+.15)>.35))throw Error("請將蟹移到副帶上方再放開");oe=null,y&&(y.orientation=null,En("reject"))}mt["r"+(Pe+1)+"_gripper"]=j?j2:ln}function Ue(){const j=t.ctrl;for(let Z=0;Z<3;Z++){const de=ee[Z]??Je[Z];it[Z].drives.forEach((x,z)=>{j[x]=de[z]})}if(T==="manual")for(const Z of O)j[Z.id]=mt[Z.name];for(const Z of fo)j[d[Z].drive]=S[Z]}function V(){const j=t.qpos,Z=t.qvel;for(let de=0;de<f.length;de++){const{q:x,v:z}=f[de],J=Ne=>{const We=Ne%4,nt=Math.floor(Ne/4)%3,pt=Math.floor(Ne/12)%2;return[-1.45+(We-1.5)*.19,(nt-1)*.26,.598+pt*.022,Ne%7*.45]},[Q,ne,Ge,Ze]=m[de]?.pose??J(de);if(j[x]=Q,j[x+1]=ne,j[x+2]=Ge,j[x+3]=Math.cos(Ze/2),j[x+4]=0,j[x+5]=Math.sin(Ze/2),j[x+6]=0,m[de]?.orientation){const[Ne,We,nt,pt]=m[de].orientation;j.set([pt,Ne,We,nt],x+3)}Z.fill(0,z,z+6)}}function W(){if(b=L.shift()??null,!b){const j=U;U=null,j?.();return}if(F=0,R={...S},E=y?.pose.slice(),b.spin&&y){D=y.orientation?y.orientation.slice():new zt().setFromAxisAngle(io,y.pose[3]).toArray();const j=ee[0]??Je[0];G={from:j[4],to:b.arm?b.arm.to[4]:j[4]}}if(b.release&&y&&(oe=null,y.orientation=null,y.pose=b.release.slice()),b.drop&&y&&(N={pose:y.pose.slice(0,4),q:y.orientation?y.orientation.slice():new zt().setFromAxisAngle(io,y.pose[3]).toArray()},oe=null),oe&&!b.follow&&b.to&&(oe.i===0&&b.name==="to_scan"&&(E[3]=Math.PI),oe.sample.orientation=null,oe=null),b.arm){const j=b.arm.index;Se[j]=ee[j]?ee[j].slice():Je[j].slice(),Be[j]=b.arm.to.slice(),ee[j]||(ee[j]=Se[j].slice())}b.follow&&!oe&&b.name==="a1_lift"&&se(0,y),ye(b.name)}function H(j,Z){L=j,U=Z,W()}function Le(j,Z){lt=j,Ee=Z,Ie()}function Ie(){if(ce=lt.shift()??null,!ce){const j=Ee;Ee=null,j?.();return}if(he=0,ce.arm&&(Se[0]=ee[0]?ee[0].slice():Je[0].slice(),Be[0]=ce.arm.to.slice(),ee[0]||(ee[0]=Se[0].slice())),ce.spin&&_e){Qe=_e.orientation?_e.orientation.slice():new zt().setFromAxisAngle(io,_e.pose[3]).toArray();const j=ee[0]??Je[0];Xe={from:j[4],to:ce.arm?ce.arm.to[4]:j[4]}}ce.drop&&_e&&(et={pose:_e.pose.slice(0,4),q:_e.orientation?_e.orientation.slice():new zt().setFromAxisAngle(io,_e.pose[3]).toArray()},Ft=null)}function De(j,Z){Et=j,at=Z,tt()}function tt(){if(Ke=Et.shift()??null,!Ke){const j=at;at=null,j?.();return}X=0,Ke.arm&&(Se[1]=ee[1]?ee[1].slice():Je[1].slice(),Be[1]=Ke.arm.to.slice(),ee[1]||(ee[1]=Se[1].slice())),Ke.to&&ot&&(ht=ot.pose.slice()),Ke.release&&ot&&(It=null,ot.orientation=null,ot.pose=Ke.release.slice())}function _t(j,Z,de,x=r,z){return{name:j,duration:Math.max(c,de/x),targets:{},to:Z,follow:z}}function Te(j,Z,de,x){return{name:j,duration:Z,targets:de,follow:x}}function qe(j,Z,de,x){return{name:Z,duration:x,targets:{},arm:{index:j,to:de}}}function bt(j,Z,de,x,z){return{name:Z,duration:x,targets:{},arm:{index:j,to:de},spin:z}}function je(j,Z,de,x,z){return{name:Z,duration:x,targets:{},arm:{index:j,to:de},hold:z}}function wt(j,Z,de,x,z){return{name:Z,duration:x,targets:{},arm:{index:j,to:de},drop:z}}function Vt(j,Z,de){return{name:j,duration:de,targets:{},arm:{index:1,to:Z}}}function Cn(j,Z,de,x=r){return{name:j,duration:Math.max(c,de/x),targets:{},to:Z}}function Di(j){if(T!=="idle")throw Error("Line is busy");if(typeof j!="string"||!j.trim()||_.has(j))throw Error("Expected a unique specimen ID");B=null,te=!1,le=!1,re=!1;for(let J=0;J<m.length;J++)m[J]?.stage==="completed"&&(m[J]=null);const Z=m.indexOf(null);if(Z<0)throw Error("No free specimen proxy");_.add(j);const de=Ar[1],x=de.pickCells[q++%de.pickCells.length];Y=x.cell;const z=new zt().setFromAxisAngle(new K(0,0,1),x.yaw).toArray();return y={id:j,bodyIndex:Z,stage:"pot",decision:null,pose:[x.x,x.y,.57,0],orientation:z},m[Z]=y,pe("started",{bodyIndex:Z,beltSpeedMps:r,pickCell:Y}),H([qe(0,"a1_above",[...x.potAbove,ln],.95),qe(0,"a1_down",[...x.potPick,ln],.6),qe(0,"a1_close",[...x.potPick,Rn],.35)],()=>{se(0,y),H([qe(0,"a1_lift",[...x.potAbove,Rn],.6),bt(0,"a1_carry",[...de.beltAbove,Rn],1.45,Qn),je(0,"a1_lower",[...de.beltDrop,Rn],.7,Qn),wt(0,"a1_open",[...de.beltDrop,ln],.35,Hn(to)),qe(0,"a1_home",[...de.home,ln],.9),_t("to_gauge",Hn(nr),Math.abs(nr-to))],()=>{y.pose=Hn(nr),ye("measure"),pe("measure_ready",{bodyIndex:y.bodyIndex,flipRadians:Math.PI})})}),V(),i.mj_forward(e,t),yn()}function Yi(j){if(T==="manual"||T==="fault")throw Error("Auto pick unavailable");if(ce||_e||rt)throw Error("Arm 1 is busy");if(typeof j!="string"||!j.trim()||_.has(j))throw Error("Expected a unique specimen ID");for(let Q=0;Q<m.length;Q++)m[Q]?.stage==="completed"&&(m[Q]=null);const Z=m.indexOf(null);if(Z<0)throw Error("No free specimen proxy");_.add(j);const de=Ar[1],x=de.pickCells[q++%de.pickCells.length];Y=x.cell;const z=new zt().setFromAxisAngle(new K(0,0,1),x.yaw).toArray(),J={id:j,bodyIndex:Z,stage:"queued",cell:x.cell,pose:[x.x,x.y,.57,0],orientation:z};return m[Z]=J,_e=J,Le([qe(0,"q_above",[...x.potAbove,ln],.95),qe(0,"q_down",[...x.potPick,ln],.6),qe(0,"q_close",[...x.potPick,Rn],.35)],()=>{Oe(J),Le([qe(0,"q_lift",[...x.potAbove,Rn],.6),bt(0,"q_carry",[...de.beltAbove,Rn],1.45,Qn),je(0,"q_lower",[...de.beltDrop,Rn],.7,Qn),wt(0,"q_open",[...de.beltDrop,ln],.35,Hn(to)),qe(0,"q_home",[...de.home,ln],.9)],()=>{rt=_e,_e=null})}),V(),i.mj_forward(e,t),yn()}function Ms(){if(!rt)throw Error("No queued crab");if(T!=="idle")throw Error("Line is busy");if(Ke||ze.length)throw Error("Arm 2 is busy");const j=rt;rt=null,B=null,te=!1,le=!1,re=!1,y=j,j.stage="intake",pe("started",{bodyIndex:j.bodyIndex,beltSpeedMps:r,pickCell:j.cell??null});const Z=j.pose[0];return H([_t("to_gauge",Hn(nr),Math.max(0,Math.abs(nr-Z)))],()=>{y.pose=Hn(nr),ye("measure"),pe("measure_ready",{bodyIndex:y.bodyIndex,flipRadians:Math.PI})}),V(),i.mj_forward(e,t),yn()}function fr(j){if(Ke||ot){ze.push(j);return}const Z=Ar[2];ot=j;const de=j.pose[0];De([Cn("r_in",Hn(Bs),Math.abs(Bs-de),r),Vt("r_above",[...Z.pickHigh,ln],.85),Vt("r_down",[...Z.pick,ln],.5),Vt("r_close",[...Z.pick,Rn],.35)],()=>{be(j),De([{...Vt("r_lift",[...Z.lift,Rn],.6),hold:Qn},{...Vt("r_carry",[...Z.placeHigh,Rn],.95),hold:Qn},{...Vt("r_lower",[...Z.place,Rn],.55),hold:Qn},{...Vt("r_open",[...Z.place,ln],.35),hold:Qn,release:[Pd,Ld,Tl,Math.PI]},Vt("r_home",[...Z.home,ln],.85)],()=>{ut.push({sample:j,phase:"out"}),ot=null,ze.length&&fr(ze.shift())})})}function pr(){if(T!=="measure")throw Error("Specimen is not at the gauge station");return H([_t("to_scan",Hn(es),Math.abs(es-nr))],()=>{y.pose=Hn(es),ye("scan"),pe("scan_ready",{bodyIndex:y.bodyIndex,flipRadians:Math.PI})}),yn()}function En(j,Z=y){const de=j==="release"?"hold":"return",x=Z;x.stage="completed",x.decision=j,pe("completed",{id:x.id,outcome:j,destination:de,bodyIndex:x.bodyIndex,position:x.pose.slice(0,3)}),y===x&&(y=null,T="idle")}function Ki(j,Z,de,x,z,J,Q){const ne=Ar[String(j+1)],Ge=[...ne.pick,ln],Ze=[...ne.pick,Rn],Ne=[...ne.place,ln];H([qe(j,J+"_above",[...ne.pickHigh,ln],.85),qe(j,J+"_down",Ge,.5),qe(j,J+"_close",Ze,.35)],()=>{se(j,y),H([{...qe(j,J+"_lift",[...ne.lift,Rn],.6),hold:Qn},{...qe(j,J+"_carry",[...ne.placeHigh,Rn],.95),hold:Qn},{...qe(j,J+"_lower",[...ne.place,Rn],.55),hold:Qn},{...qe(j,J+"_open",Ne,.35),hold:Qn}],()=>{oe=null,y.pose=[Z,de,Tl,Math.PI],y.orientation=null;const We=Tl,nt=Math.sign(z-de)||1,pt=z+nt*.25;H([qe(j,J+"_home",[...ne.home,ln],.85),_t(J+"_out",[x,z,We,Math.PI],Math.hypot(x-Z,z-de),s),_t(J+"_off",[x,pt,We,Math.PI],.25,s),_t(J+"_fall",[x,pt,-1.6,Math.PI],Math.abs(We+1.6),1.15)],()=>Q())})})}function Ur(j){B=y.id,te=!1,le=!1,re=!1,H([j,_t("to_review",Hn(Hs),Hs-es)],Or)}function Or(){if(te){H([_t("to_hold",Hn(zs),zs-Hs),_t("drop",[zs,0,.06,Math.PI],Math.abs(B2-.06),.8)],()=>En("release"));return}le||(re=!0,pe("review_timeout",{bodyIndex:y.bodyIndex,caseId:y.id})),Ki(2,H2,G2,V2,W2,"a3",()=>En("reject"))}function Ut(j){if(T!=="scan")throw Error("Specimen is not at capture station");if(!["release","reject","review"].includes(j))throw Error("Invalid decision");const Z=y;return Z.decision=j,pe("decision",{outcome:j,mode:"auto"}),j==="reject"?(Z.stage="rejecting",y=null,T="idle",fr(Z)):(Z.stage="departing",Gt.push({sample:Z,dropping:!1,t:0}),y=null,T="idle"),V(),i.mj_forward(e,t),yn()}function kr(j){if(T!=="scan")throw Error("Specimen is not at capture station");if(!["release","reject","review"].includes(j))throw Error("Invalid decision");y.decision=j,pe("decision",{outcome:j});const Z=Te("a1_retract",.85,{a1_roll:0});return j==="reject"?H([Z,_t("to_eject",Hn(Bs),Bs-es)],()=>{Ki(1,Pd,Ld,z2,Rr,"a2",()=>En("reject"))}):Ur(Z),yn()}function mr(j){if(T!=="to_review")throw Error("未有進行中的人工覆核");if(le)throw Error("這一宗已覆核");return le=!0,te=!!j,pe(j?"review_pass":"review_fail",{bodyIndex:y.bodyIndex,caseId:y.id}),yn()}function Bn(j){if(j){if(T==="manual")return yn();if(T!=="idle")throw Error("Manual setup requires an empty idle workcell");T="manual";for(const Z of O)mt[Z.name]=t.ctrl[Z.id];me(0),pe("manual_started")}else if(T==="manual"){if(y)throw Error("請先完成副帶交接");oe=null,m[0]=null,H([Te("manual_home",1.2,Id)],()=>{T="idle",pe("manual_ended")})}return yn()}function _r(j,Z){if(T!=="manual")throw Error("Manual mode is disabled");const de=O.find(z=>z.name===j);if(de){const z=e.actuator_ctrlrange;Z>=z[de.id*2]&&Z<=z[de.id*2+1]&&(mt[j]=Z);return}const x=d[j];if(!x||!Number.isFinite(Z)||Z<x.min||Z>x.max)throw Error("Joint target is outside its actuator range");S[j]=Z,Ue()}function ii(){if(b){F+=c;const j=Math.min(1,F/b.duration);for(const[Z,de]of Object.entries(b.targets))S[Z]=R[Z]+(de-R[Z])*no(j);if(b.arm){const Z=b.arm.index;for(let de=0;de<6;de++)ee[Z][de]=Se[Z][de]+(Be[Z][de]-Se[Z][de])*no(j)}if(b.drop&&y){const Z=j*j,de=b.drop,x=N.pose;y.pose=[x[0],x[1],x[2]+(de[2]-x[2])*Z,de[3]],y.orientation=j>=1?null:N.q.slice()}}if(ce){he+=c;const j=Math.min(1,he/ce.duration);if(ce.arm)for(let Z=0;Z<6;Z++)ee[0][Z]=Se[0][Z]+(Be[0][Z]-Se[0][Z])*no(j);if(ce.drop&&_e&&et){const Z=j*j,de=ce.drop,x=et.pose;_e.pose=[x[0],x[1],x[2]+(de[2]-x[2])*Z,de[3]],_e.orientation=j>=1?null:et.q.slice()}}if(Ke){X+=c;const j=Math.min(1,X/Ke.duration);if(Ke.arm)for(let Z=0;Z<6;Z++)ee[1][Z]=Se[1][Z]+(Be[1][Z]-Se[1][Z])*no(j);Ke.to&&ot&&ht&&(ot.pose=Dd(ht,Ke.to,j))}if(Ue(),i.mj_step(e,t),b&&(b.follow&&!oe&&(y.pose=b.follow()),b.to&&(y.pose=Dd(E,b.to,Math.min(1,F/b.duration)))),Re(),b&&y){if(b.hold)y.orientation=b.hold.slice();else if(b.spin&&oe&&G){const j=G.from-G.to,Z=ee[0]?ee[0][4]:G.to,de=Math.abs(j)>1e-6?Math.min(1,Math.max(0,(G.from-Z)/j)):1,x=new zt(...D).slerp(new zt(...b.spin),de);y.orientation=x.toArray()}}if(ce&&_e){if(ce.hold)_e.orientation=ce.hold.slice();else if(ce.spin&&Ft&&Xe){const j=Xe.from-Xe.to,Z=ee[0]?ee[0][4]:Xe.to,de=Math.abs(j)>1e-6?Math.min(1,Math.max(0,(Xe.from-Z)/j)):1,x=new zt(...Qe).slerp(new zt(...ce.spin),de);_e.orientation=x.toArray()}}Ke&&ot&&Ke.hold&&(ot.orientation=Ke.hold.slice()),b&&F+1e-9>=b.duration&&(Object.entries(b.targets).every(([Z,de])=>Math.abs(Me(Z)-de)<=(Z==="a1_roll"?.035:.0025))?W():F>b.duration+4&&(ie="Actuator tracking timeout at "+T,pe("fault",{reason:ie,joints:ue(),targets:{...S}}),b=null,ye("fault"))),ce&&he+1e-9>=ce.duration&&Ie(),Ke&&X+1e-9>=Ke.duration&&tt();for(let j=Gt.length-1;j>=0;j--){const Z=Gt[j],de=Z.sample;if(!Z.dropping)de.pose[0]<zs?de.pose[0]=Math.min(zs,de.pose[0]+r*c):(Z.dropping=!0,Z.t=0);else{Z.t+=c;const x=Math.min(1,Z.t/.8),z=x*x;de.pose[2]=Ac+(.06-Ac)*z,x>=1&&(En("release",de),Gt.splice(j,1))}}for(let j=ut.length-1;j>=0;j--){const Z=ut[j],de=Z.sample;Z.phase==="out"?(de.pose[1]=Math.max(Rr,de.pose[1]-s*c),de.pose[1]<=Rr&&(de.pose[1]=Rr,Z.phase="off")):Z.phase==="off"?(de.pose[1]=Math.max(Rr-.25,de.pose[1]-s*c),de.pose[1]<=Rr-.25&&(de.pose[1]=Rr-.25,Z.phase="fall")):(de.pose[2]-=1.15*c,de.pose[2]<=-1.6&&(de.pose[2]=-1.6,En("reject",de),ut.splice(j,1)))}if(rt&&!_e){const j=y?y.pose[0]:es,Z=Math.min(gt,j-.3);rt.pose[0]<Z&&(rt.pose[0]=Math.min(Z,rt.pose[0]+r*c))}V()}function gr(j){if(!Number.isFinite(j)||j<0||j>60)throw Error("Invalid simulation interval");for(I+=j;I+1e-12>=c;)ii(),I-=c;return i.mj_forward(e,t),yn()}function yn(){const j=m.filter(Boolean).map(Z=>({...Z,pose:Z.pose.slice(),bodyId:f[Z.bodyIndex].bodyId}));return{phase:T,activeId:y?.id??null,activeBodyIndex:y?.bodyIndex??null,pickCell:Y,armBusy:!!ce,arm2Busy:!!Ke||ze.length>0,pickJob:_e?{id:_e.id,bodyIndex:_e.bodyIndex,cell:_e.cell}:null,queued:rt?{id:rt.id,bodyIndex:rt.bodyIndex,cell:rt.cell}:null,review:{id:B,open:T==="to_review",decided:le,passed:te,timeout:re,remaining:T==="to_review"&&y?Math.max(0,(Hs-y.pose[0])/r):0},samples:j,joints:ue(),targets:{...S},events:g.slice(),armPositions:Object.fromEntries(O.map(Z=>[Z.name,t.qpos[Z.q]])),armTargets:{...mt},attached:oe?.i??null,manualArm:Pe,time:t.time,beltSpeedMps:r,fault:ie}}return V(),Ue(),i.mj_forward(e,t),{manualStage:me,manualGrip:ge,start:Di,queuePick:Yi,promoteQueued:Ms,measureComplete:pr,decide:kr,decideAuto:Ut,reviewDecision:mr,update:gr,snapshot:yn,setManual:Bn,setManualTarget:_r}}const Nd={type:"change"},lu={type:"start"},e0={type:"end"},ro=new ha,Fd=new Vi,K2=Math.cos(70*So.DEG2RAD),un=new K,Gn=2*Math.PI,Ht={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Al=1e-6;class $2 extends Wb{constructor(e,t=null){super(e,t),this.state=Ht.NONE,this.target=new K,this.cursor=new K,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:is.ROTATE,MIDDLE:is.DOLLY,RIGHT:is.PAN},this.touches={ONE:ns.ROTATE,TWO:ns.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new K,this._lastQuaternion=new zt,this._lastTargetPosition=new K,this._quat=new zt().setFromUnitVectors(e.up,new K(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new od,this._sphericalDelta=new od,this._scale=1,this._panOffset=new K,this._rotateStart=new yt,this._rotateEnd=new yt,this._rotateDelta=new yt,this._panStart=new yt,this._panEnd=new yt,this._panDelta=new yt,this._dollyStart=new yt,this._dollyEnd=new yt,this._dollyDelta=new yt,this._dollyDirection=new K,this._mouse=new yt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=J2.bind(this),this._onPointerDown=Z2.bind(this),this._onPointerUp=Q2.bind(this),this._onContextMenu=aw.bind(this),this._onMouseWheel=nw.bind(this),this._onKeyDown=iw.bind(this),this._onTouchStart=rw.bind(this),this._onTouchMove=sw.bind(this),this._onMouseDown=ew.bind(this),this._onMouseMove=tw.bind(this),this._interceptControlDown=ow.bind(this),this._interceptControlUp=lw.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ht.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Nd),this.update(),this.state=Ht.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;un.copy(t).sub(this.target),un.applyQuaternion(this._quat),this._spherical.setFromVector3(un),this.autoRotate&&this.state===Ht.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Gn:n>Math.PI&&(n-=Gn),r<-Math.PI?r+=Gn:r>Math.PI&&(r-=Gn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(un.setFromSpherical(this._spherical),un.applyQuaternion(this._quatInverse),t.copy(this.target).add(un),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const c=un.length();o=this._clampDistance(c*this._scale);const h=c-o;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),s=!!h}else if(this.object.isOrthographicCamera){const c=new K(this._mouse.x,this._mouse.y,0);c.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=h!==this.object.zoom;const d=new K(this._mouse.x,this._mouse.y,0);d.unproject(this.object),this.object.position.sub(d).add(c),this.object.updateMatrixWorld(),o=un.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ro.origin.copy(this.object.position),ro.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ro.direction))<K2?this.object.lookAt(this.target):(Fd.setFromNormalAndCoplanarPoint(this.object.up,this.target),ro.intersectPlane(Fd,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Al||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Al||this._lastTargetPosition.distanceToSquared(this.target)>Al?(this.dispatchEvent(Nd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Gn/60*this.autoRotateSpeed*e:Gn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){un.setFromMatrixColumn(t,0),un.multiplyScalar(-e),this._panOffset.add(un)}_panUp(e,t){this.screenSpacePanning===!0?un.setFromMatrixColumn(t,1):(un.setFromMatrixColumn(t,0),un.crossVectors(this.object.up,un)),un.multiplyScalar(e),this._panOffset.add(un)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;un.copy(r).sub(this.target);let s=un.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,o=n.width,c=n.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/c)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,c=(e.pageY+t.y)*.5;this._updateZoomParameters(o,c)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new yt,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Z2(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function J2(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Q2(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(e0),this.state=Ht.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function ew(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case is.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ht.DOLLY;break;case is.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ht.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ht.ROTATE}break;case is.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ht.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ht.PAN}break;default:this.state=Ht.NONE}this.state!==Ht.NONE&&this.dispatchEvent(lu)}function tw(i){switch(this.state){case Ht.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ht.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function nw(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ht.NONE||(i.preventDefault(),this.dispatchEvent(lu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(e0))}function iw(i){this.enabled!==!1&&this._handleKeyDown(i)}function rw(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ns.ROTATE:if(this.enableRotate===!1){this.state=Ht.NONE;break}this._handleTouchStartRotate(i),this.state=Ht.TOUCH_ROTATE;break;case ns.PAN:if(this.enablePan===!1){this.state=Ht.NONE;break}this._handleTouchStartPan(i),this.state=Ht.TOUCH_PAN;break;default:this.state=Ht.NONE}break;case 2:switch(this.touches.TWO){case ns.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ht.TOUCH_DOLLY_PAN;break;case ns.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ht.TOUCH_DOLLY_ROTATE;break;default:this.state=Ht.NONE}break;default:this.state=Ht.NONE}this.state!==Ht.NONE&&this.dispatchEvent(lu)}function sw(i){switch(this._trackPointer(i),this.state){case Ht.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ht.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ht.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ht.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ht.NONE}}function aw(i){this.enabled!==!1&&i.preventDefault()}function ow(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function lw(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ud(i,e){if(e===Z1)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===xc||e===yf){let t=i.getIndex();if(t===null){const s=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)s.push(c);i.setIndex(s),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,r=[];if(e===xc)for(let s=1;s<=n;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function cw(i){const e=new Map,t=new Map,n=i.clone();return t0(i,n,function(r,s){e.set(s,r),t.set(r,s)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;const s=r,o=e.get(r),c=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=c.map(function(h){return t.get(h)}),s.bind(s.skeleton,s.bindMatrix)}),n}function t0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)t0(i.children[n],e.children[n],t)}class uw extends xs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new mw(t)}),this.register(function(t){return new _w(t)}),this.register(function(t){return new gw(t)}),this.register(function(t){return new Tw(t)}),this.register(function(t){return new Aw(t)}),this.register(function(t){return new Rw(t)}),this.register(function(t){return new yw(t)}),this.register(function(t){return new bw(t)}),this.register(function(t){return new xw(t)}),this.register(function(t){return new Sw(t)}),this.register(function(t){return new pw(t)}),this.register(function(t){return new Mw(t)}),this.register(function(t){return new vw(t)}),this.register(function(t){return new ww(t)}),this.register(function(t){return new Ew(t)}),this.register(function(t){return new dw(t)}),this.register(function(t){return new Od(t,Lt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Od(t,Lt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Cw(t)})}load(e,t,n,r){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const d=Qs.extractUrlBase(e);o=Qs.resolveURL(d,this.path)}else o=Qs.extractUrlBase(e);this.manager.itemStart(e);const c=function(d){r?r(d):console.error(d),s.manager.itemError(e),s.manager.itemEnd(e)},h=new zf(this.manager);h.setPriority(this.priority),h.setCache(this.cache),h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(e,function(d){try{s.parse(d,o,function(f){t(f),s.manager.itemEnd(e)},c)}catch(f){c(f)}},n,c)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s;const o={},c={},h=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(h.decode(new Uint8Array(e,0,4))===n0){try{o[Lt.KHR_BINARY_GLTF]=new Pw(e)}catch(m){r&&r(m);return}s=JSON.parse(o[Lt.KHR_BINARY_GLTF].content)}else s=JSON.parse(h.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const d=new Vw(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});d.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){const m=this.pluginCallbacks[f](d);m.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[m.name]=m,o[m.name]=!0}if(s.extensionsUsed)for(let f=0;f<s.extensionsUsed.length;++f){const m=s.extensionsUsed[f],_=s.extensionsRequired||[];switch(m){case Lt.KHR_MATERIALS_UNLIT:o[m]=new fw;break;case Lt.KHR_DRACO_MESH_COMPRESSION:o[m]=new Lw(s,this.dracoLoader);break;case Lt.KHR_TEXTURE_TRANSFORM:o[m]=new Iw;break;case Lt.KHR_MESH_QUANTIZATION:o[m]=new Dw;break;default:_.indexOf(m)>=0&&c[m]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+m+'".')}}d.setExtensions(o),d.setPlugins(c),d.parse(n,r)}parseAsync(e,t){const n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}}function hw(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function en(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const Lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class dw{constructor(e){this.parser=e,this.name=Lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let r=t.cache.get(n);if(r)return r;const s=t.json,h=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let d;const f=new vt(16777215);h.color!==void 0&&f.setRGB(h.color[0],h.color[1],h.color[2],$n);const m=h.range!==void 0?h.range:0;switch(h.type){case"directional":d=new Ec(f),d.target.position.set(0,0,-1),d.add(d.target);break;case"point":d=new Lb(f),d.distance=m;break;case"spot":d=new Cb(f),d.distance=m,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,d.angle=h.spot.outerConeAngle,d.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,d.target.position.set(0,0,-1),d.add(d.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}return d.position.set(0,0,0),xi(d,h),h.intensity!==void 0&&(d.intensity=h.intensity),d.name=t.createUniqueName(h.name||"light_"+e),r=Promise.resolve(d),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],c=(s.extensions&&s.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(h){return n._getNodeRef(t.cache,c,h)})}}class fw{constructor(){this.name=Lt.KHR_MATERIALS_UNLIT}getMaterialType(){return lr}extendParams(e,t,n){const r=[];e.color=new vt(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],$n),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,hn))}return Promise.all(r)}}class pw{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class mw{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return en(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new yt(s,s)}return Promise.all(r)}}class _w{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return en(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}}class gw{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return en(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class vw{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return en(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}}class yw{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_SHEEN}getMaterialType(e){return en(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];if(t.sheenColor=new vt(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],$n)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,hn)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}}class bw{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return en(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}}class xw{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_VOLUME}getMaterialType(e){return en(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const s=n.attenuationColor||[1,1,1];return t.attenuationColor=new vt().setRGB(s[0],s[1],s[2],$n),Promise.all(r)}}class Sw{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_IOR}getMaterialType(e){return en(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class Mw{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return en(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const s=n.specularColorFactor||[1,1,1];return t.specularColor=new vt().setRGB(s[0],s[1],s[2],$n),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,hn)),Promise.all(r)}}class Ew{constructor(e){this.parser=e,this.name=Lt.EXT_MATERIALS_BUMP}getMaterialType(e){return en(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}}class ww{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return en(this.parser,e,this.name)!==null?fi:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();const r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}}class Tw{constructor(e){this.parser=e,this.name=Lt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;const s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}}class Aw{constructor(e){this.parser=e,this.name=Lt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],c=r.images[o.source];let h=n.textureLoader;if(c.uri){const d=n.options.manager.getHandler(c.uri);d!==null&&(h=d)}return n.loadTextureImage(e,o.source,h)}}class Rw{constructor(e){this.parser=e,this.name=Lt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],c=r.images[o.source];let h=n.textureLoader;if(c.uri){const d=n.options.manager.getHandler(c.uri);d!==null&&(h=d)}return n.loadTextureImage(e,o.source,h)}}class Od{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(c){const h=r.byteOffset||0,d=r.byteLength||0,f=r.count,m=r.byteStride,_=new Uint8Array(c,h,d);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(f,m,_,r.mode,r.filter).then(function(g){return g.buffer}):o.ready.then(function(){const g=new ArrayBuffer(f*m);return o.decodeGltfBuffer(new Uint8Array(g),f,m,_,r.mode,r.filter),g})})}else return null}}class Cw{constructor(e){this.name=Lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const r=t.meshes[n.mesh];for(const d of r.primitives)if(d.mode!==ei.TRIANGLES&&d.mode!==ei.TRIANGLE_STRIP&&d.mode!==ei.TRIANGLE_FAN&&d.mode!==void 0)return null;const o=n.extensions[this.name].attributes,c=[],h={};for(const d in o)c.push(this.parser.getDependency("accessor",o[d]).then(f=>(h[d]=f,h[d])));return c.length<1?null:(c.push(this.parser.createNodeMesh(e)),Promise.all(c).then(d=>{const f=d.pop(),m=f.isGroup?f.children:[f],_=d[0].count,g=[];for(const S of m){const T=new St,y=new K,b=new zt,L=new K(1,1,1),U=new Jy(S.geometry,S.material,_);for(let F=0;F<_;F++)h.TRANSLATION&&y.fromBufferAttribute(h.TRANSLATION,F),h.ROTATION&&b.fromBufferAttribute(h.ROTATION,F),h.SCALE&&L.fromBufferAttribute(h.SCALE,F),U.setMatrixAt(F,T.compose(y,b,L));let I=null;for(const F in h)if(F==="_COLOR_0"){const R=h[F];U.instanceColor=new Mo(R.array,R.itemSize,R.normalized)}else if(F!=="TRANSLATION"&&F!=="ROTATION"&&F!=="SCALE"){if(I===null){const E=U.geometry;I=new kn,I.name=E.name;for(const D in E.attributes)I.setAttribute(D,E.attributes[D]);for(const D in E.morphAttributes)I.morphAttributes[D]=E.morphAttributes[D];E.index!==null&&I.setIndex(E.index),I.morphTargetsRelative=E.morphTargetsRelative;for(const D of E.groups)I.addGroup(D.start,D.count,D.materialIndex);E.boundingBox!==null&&(I.boundingBox=E.boundingBox.clone()),E.boundingSphere!==null&&(I.boundingSphere=E.boundingSphere.clone()),I.drawRange.start=E.drawRange.start,I.drawRange.count=E.drawRange.count,I.userData=Object.assign({},E.userData),U.geometry=I}const R=h[F];I.setAttribute(F,new Mo(R.array,R.itemSize,R.normalized))}Qt.prototype.copy.call(U,S),this.parser.assignFinalMaterial(U),g.push(U)}return f.isGroup?(f.clear(),f.add(...g),f):g[0]}))}}const n0="glTF",Gs=12,kd={JSON:1313821514,BIN:5130562};class Pw{constructor(e){this.name=Lt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Gs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==n0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-Gs,s=new DataView(e,Gs);let o=0;for(;o<r;){const c=s.getUint32(o,!0);o+=4;const h=s.getUint32(o,!0);if(o+=4,h===kd.JSON){const d=new Uint8Array(e,Gs+o,c);this.content=n.decode(d)}else if(h===kd.BIN){const d=Gs+o;this.body=e.slice(d,d+c)}o+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Lw{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,c={},h={},d={};for(const f in o){const m=Rc[f]||f.toLowerCase();c[m]=o[f]}for(const f in e.attributes){const m=Rc[f]||f.toLowerCase();if(o[f]!==void 0){const _=n.accessors[e.attributes[f]],g=ls[_.componentType];d[m]=g.name,h[m]=_.normalized===!0}}return t.getDependency("bufferView",s).then(function(f){return new Promise(function(m,_){r.decodeDracoFile(f,function(g){for(const S in g.attributes){const T=g.attributes[S],y=h[S];y!==void 0&&(T.normalized=y)}m(g)},c,d,$n,_)})})}}class Iw{constructor(){this.name=Lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class Dw{constructor(){this.name=Lt.KHR_MESH_QUANTIZATION}}class i0 extends vs{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){const s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,h=c*2,d=c*3,f=r-t,m=(n-t)/f,_=m*m,g=_*m,S=e*d,T=S-d,y=-2*g+3*_,b=g-_,L=1-y,U=b-_+m;for(let I=0;I!==c;I++){const F=o[T+I+c],R=o[T+I+h]*f,E=o[S+I+c],D=o[S+I]*f;s[I]=L*F+U*R+y*E+b*D}return s}}const Nw=new zt;class Fw extends i0{interpolate_(e,t,n,r){const s=super.interpolate_(e,t,n,r);return Nw.fromArray(s).normalize().toArray(s),s}}const ei={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ls={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Bd={9728:dn,9729:Mn,9984:df,9985:ao,9986:Xs,9987:wi},zd={33071:Ei,33648:go,10497:us},Rl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Rc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ir={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Uw={CUBICSPLINE:void 0,LINEAR:ra,STEP:ia},Cl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ow(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new os({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:cr})),i.DefaultMaterial}function Cr(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function xi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function kw(i,e,t){let n=!1,r=!1,s=!1;for(let d=0,f=e.length;d<f;d++){const m=e[d];if(m.POSITION!==void 0&&(n=!0),m.NORMAL!==void 0&&(r=!0),m.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);const o=[],c=[],h=[];for(let d=0,f=e.length;d<f;d++){const m=e[d];if(n){const _=m.POSITION!==void 0?t.getDependency("accessor",m.POSITION):i.attributes.position;o.push(_)}if(r){const _=m.NORMAL!==void 0?t.getDependency("accessor",m.NORMAL):i.attributes.normal;c.push(_)}if(s){const _=m.COLOR_0!==void 0?t.getDependency("accessor",m.COLOR_0):i.attributes.color;h.push(_)}}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(h)]).then(function(d){const f=d[0],m=d[1],_=d[2];return n&&(i.morphAttributes.position=f),r&&(i.morphAttributes.normal=m),s&&(i.morphAttributes.color=_),i.morphTargetsRelative=!0,i})}function Bw(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function zw(i){let e;const t=i.extensions&&i.extensions[Lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Pl(t.attributes):e=i.indices+":"+Pl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Pl(i.targets[n]);return e}function Pl(i){let e="";const t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Cc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Hw(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Gw=new St;class Vw{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new hw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const c=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(c)===!0;const h=c.match(/Version\/(\d+)/);r=n&&h?parseInt(h[1],10):-1,s=c.indexOf("Firefox")>-1,o=s?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?(this.textureLoader=new Tb(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Db(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zf(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const c={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return Cr(s,c,r),xi(c,r),Promise.all(n._invokeAll(function(h){return h.afterRoot&&h.afterRoot(c)})).then(function(){for(const h of c.scenes)h.updateMatrixWorld();e(c)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){const o=t[r].joints;for(let c=0,h=o.length;c<h;c++)e[o[c]].isBone=!0}for(let r=0,s=e.length;r<s;r++){const o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const r=n.clone(),s=(o,c)=>{const h=this.associations.get(o);h!=null&&this.associations.set(c,h);for(const[d,f]of o.children.entries())s(f,c.children[d])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const r=e(t[n]);if(r)return r}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let r=0;r<t.length;r++){const s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Lt.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(s,o){n.load(Qs.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){const t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){const o=Rl[r.type],c=ls[r.componentType],h=r.normalized===!0,d=new c(r.count*o);return Promise.resolve(new ni(d,o,h))}const s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){const c=o[0],h=Rl[r.type],d=ls[r.componentType],f=d.BYTES_PER_ELEMENT,m=f*h,_=r.byteOffset||0,g=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,S=r.normalized===!0;let T,y;if(g&&g!==m){const b=Math.floor(_/g),L="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+b+":"+r.count;let U=t.cache.get(L);U||(T=new d(c,b*g,r.count*g/f),U=new Vy(T,g/f),t.cache.add(L,U)),y=new $c(U,h,_%g/f,S)}else c===null?T=new d(r.count*h):T=new d(c,_,r.count*h),y=new ni(T,h,S);if(r.sparse!==void 0){const b=Rl.SCALAR,L=ls[r.sparse.indices.componentType],U=r.sparse.indices.byteOffset||0,I=r.sparse.values.byteOffset||0,F=new L(o[1],U,r.sparse.count*b),R=new d(o[2],I,r.sparse.count*h);c!==null&&(y=new ni(y.array.slice(),y.itemSize,y.normalized)),y.normalized=!1;for(let E=0,D=F.length;E<D;E++){const G=F[E];if(y.setX(G,R[E*h]),h>=2&&y.setY(G,R[E*h+1]),h>=3&&y.setZ(G,R[E*h+2]),h>=4&&y.setW(G,R[E*h+3]),h>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}y.normalized=S}return y})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s];let c=this.textureLoader;if(o.uri){const h=n.manager.getHandler(o.uri);h!==null&&(c=h)}return this.loadTextureImage(e,s,c)}loadTextureImage(e,t,n){const r=this,s=this.json,o=s.textures[e],c=s.images[t],h=(c.uri||c.bufferView)+":"+o.sampler;if(this.textureCache[h])return this.textureCache[h];const d=this.loadImageSource(t,n).then(function(f){f.flipY=!1,f.name=o.name||c.name||"",f.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(f.name=c.uri);const _=(s.samplers||{})[o.sampler]||{};return f.magFilter=Bd[_.magFilter]||Mn,f.minFilter=Bd[_.minFilter]||wi,f.wrapS=zd[_.wrapS]||us,f.wrapT=zd[_.wrapT]||us,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==dn&&f.minFilter!==Mn,r.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[h]=d,d}loadImageSource(e,t){const n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(_=>_.clone());const o=r.images[e],c=self.URL||self.webkitURL;let h=o.uri||"",d=!1,f;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)f=n.getDependency("bufferView",o.bufferView).then(function(_){return new Promise(function(g,S){t.parse(_,g,S)})});else{if(o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(_){d=!0;const g=new Blob([_],{type:o.mimeType});return h=c.createObjectURL(g),h});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");f=Promise.resolve(h).then(function(_){return new Promise(function(g,S){let T=g;t.isImageBitmapLoader===!0&&(T=function(y){const b=new vn(y);b.needsUpdate=!0,g(b)}),t.load(Qs.resolveURL(_,s.path),T,void 0,S)})})}const m=f.then(function(_){return d===!0&&c.revokeObjectURL(h),xi(_,o),_.userData.mimeType=o.mimeType||Hw(o.uri),_}).catch(function(_){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),_});return this.sourceCache[e]=m,m}assignTexture(e,t,n,r){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Lt.KHR_TEXTURE_TRANSFORM]){const c=n.extensions!==void 0?n.extensions[Lt.KHR_TEXTURE_TRANSFORM]:void 0;if(c){const h=s.associations.get(o);o=s.extensions[Lt.KHR_TEXTURE_TRANSFORM].extendTexture(o,c),s.associations.set(o,h)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const c="PointsMaterial:"+n.uuid;let h=this.cache.get(c);h||(h=new Df,Ai.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,h.sizeAttenuation=!1,this.cache.add(c,h)),n=h}else if(e.isLine){const c="LineBasicMaterial:"+n.uuid;let h=this.cache.get(c);h||(h=new If,Ai.prototype.copy.call(h,n),h.color.copy(n.color),h.map=n.map,this.cache.add(c,h)),n=h}if(r||s||o){let c="ClonedMaterial:"+n.uuid+":";r&&(c+="derivative-tangents:"),s&&(c+="vertex-colors:"),o&&(c+="flat-shading:");let h=this.cache.get(c);h||(h=n.clone(),s&&(h.vertexColors=!0),o&&(h.flatShading=!0),r&&(h.normalScale&&(h.normalScale.y*=-1),h.clearcoatNormalScale&&(h.clearcoatNormalScale.y*=-1)),this.cache.add(c,h),this.associations.set(h,this.associations.get(n))),n=h}e.material=n}getMaterialType(){return os}loadMaterial(e){const t=this,n=this.json,r=this.extensions,s=n.materials[e];let o;const c={},h=s.extensions||{},d=[];if(h[Lt.KHR_MATERIALS_UNLIT]){const m=r[Lt.KHR_MATERIALS_UNLIT];o=m.getMaterialType(),d.push(m.extendParams(c,s,t))}else{const m=s.pbrMetallicRoughness||{};if(c.color=new vt(1,1,1),c.opacity=1,Array.isArray(m.baseColorFactor)){const _=m.baseColorFactor;c.color.setRGB(_[0],_[1],_[2],$n),c.opacity=_[3]}m.baseColorTexture!==void 0&&d.push(t.assignTexture(c,"map",m.baseColorTexture,hn)),c.metalness=m.metallicFactor!==void 0?m.metallicFactor:1,c.roughness=m.roughnessFactor!==void 0?m.roughnessFactor:1,m.metallicRoughnessTexture!==void 0&&(d.push(t.assignTexture(c,"metalnessMap",m.metallicRoughnessTexture)),d.push(t.assignTexture(c,"roughnessMap",m.metallicRoughnessTexture))),o=this._invokeOne(function(_){return _.getMaterialType&&_.getMaterialType(e)}),d.push(Promise.all(this._invokeAll(function(_){return _.extendMaterialParams&&_.extendMaterialParams(e,c)})))}s.doubleSided===!0&&(c.side=Vn);const f=s.alphaMode||Cl.OPAQUE;if(f===Cl.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,f===Cl.MASK&&(c.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==lr&&(d.push(t.assignTexture(c,"normalMap",s.normalTexture)),c.normalScale=new yt(1,1),s.normalTexture.scale!==void 0)){const m=s.normalTexture.scale;c.normalScale.set(m,m)}if(s.occlusionTexture!==void 0&&o!==lr&&(d.push(t.assignTexture(c,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==lr){const m=s.emissiveFactor;c.emissive=new vt().setRGB(m[0],m[1],m[2],$n)}return s.emissiveTexture!==void 0&&o!==lr&&d.push(t.assignTexture(c,"emissiveMap",s.emissiveTexture,hn)),Promise.all(d).then(function(){const m=new o(c);return s.name&&(m.name=s.name),xi(m,s),t.associations.set(m,{materials:e}),s.extensions&&Cr(r,m,s),m})}createUniqueName(e){const t=jt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,r=this.primitiveCache;function s(c){return n[Lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(h){return Hd(h,c,t)})}const o=[];for(let c=0,h=e.length;c<h;c++){const d=e[c],f=zw(d),m=r[f];if(m)o.push(m.promise);else{let _;d.extensions&&d.extensions[Lt.KHR_DRACO_MESH_COMPRESSION]?_=s(d):_=Hd(new kn,d,t),d.mode===ei.TRIANGLE_STRIP?_=_.then(g=>Ud(g,yf)):d.mode===ei.TRIANGLE_FAN&&(_=_.then(g=>Ud(g,xc))),r[f]={primitive:d,promise:_},o.push(_)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,c=[];for(let h=0,d=o.length;h<d;h++){const f=o[h].material===void 0?Ow(this.cache):this.getDependency("material",o[h].material);c.push(f)}return c.push(t.loadGeometries(o)),Promise.all(c).then(async function(h){const d=h.slice(0,h.length-1),f=h[h.length-1],m=[];for(let g=0,S=f.length;g<S;g++){const T=f[g],y=o[g];let b;const L=d[g];if(y.mode===ei.TRIANGLES||y.mode===ei.TRIANGLE_STRIP||y.mode===ei.TRIANGLE_FAN||y.mode===void 0){const U=s.isSkinnedMesh===!0,I=T.hasAttribute("skinIndex")&&T.hasAttribute("skinWeight");U&&I===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),b=U&&I?new Ky(T,L):new Zn(T,L),b.isSkinnedMesh===!0&&b.normalizeSkinWeights()}else if(y.mode===ei.LINES)b=new eb(T,L);else if(y.mode===ei.LINE_STRIP)b=new eu(T,L);else if(y.mode===ei.LINE_LOOP)b=new tb(T,L);else if(y.mode===ei.POINTS)b=new nb(T,L);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);Object.keys(b.geometry.morphAttributes).length>0&&Bw(b,s),b.name=t.createUniqueName(s.name||"mesh_"+e),xi(b,s),y.extensions&&Cr(r,b,y),t.assignFinalMaterial(b),m.push(b)}for(let g=0,S=m.length;g<S;g++)t.associations.set(m[g],{meshes:e,primitives:g});if(m.length===1)return s.extensions&&Cr(r,m[0],s),m[0];const _=new hi;s.extensions&&Cr(r,_,s),t.associations.set(_,{meshes:e});for(let g=0,S=m.length;g<S;g++)_.add(m[g]);return _})}loadCamera(e){let t;const n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Dn(So.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new da(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),xi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){const s=r.pop(),o=r,c=[],h=[];for(let d=0,f=o.length;d<f;d++){const m=o[d];if(m){c.push(m);const _=new St;s!==null&&_.fromArray(s.array,d*16),h.push(_)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[d])}return new Jc(c,h)})}loadAnimation(e){const t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],c=[],h=[],d=[],f=[];for(let m=0,_=r.channels.length;m<_;m++){const g=r.channels[m],S=r.samplers[g.sampler],T=g.target,y=T.node,b=r.parameters!==void 0?r.parameters[S.input]:S.input,L=r.parameters!==void 0?r.parameters[S.output]:S.output;T.node!==void 0&&(o.push(this.getDependency("node",y)),c.push(this.getDependency("accessor",b)),h.push(this.getDependency("accessor",L)),d.push(S),f.push(T))}return Promise.all([Promise.all(o),Promise.all(c),Promise.all(h),Promise.all(d),Promise.all(f)]).then(function(m){const _=m[0],g=m[1],S=m[2],T=m[3],y=m[4],b=[];for(let U=0,I=_.length;U<I;U++){const F=_[U],R=g[U],E=S[U],D=T[U],G=y[U];if(F===void 0)continue;F.updateMatrix&&F.updateMatrix();const N=n._createAnimationTracks(F,R,E,D,G);if(N)for(let q=0;q<N.length;q++)b.push(N[q])}const L=new yb(s,void 0,b);return xi(L,r),L})}createNodeMesh(e){const t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(c){if(c.isMesh)for(let h=0,d=r.weights.length;h<d;h++)c.morphTargetInfluences[h]=r.weights[h]}),o})}loadNode(e){const t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],c=r.children||[];for(let d=0,f=c.length;d<f;d++)o.push(n.getDependency("node",c[d]));const h=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),h]).then(function(d){const f=d[0],m=d[1],_=d[2];_!==null&&f.traverse(function(g){g.isSkinnedMesh&&g.bind(_,Gw)});for(let g=0,S=m.length;g<S;g++)f.add(m[g]);if(f.userData.pivot!==void 0&&m.length>0){const g=f.userData.pivot,S=m[0];f.pivot=new K().fromArray(g),f.position.x-=g[0],f.position.y-=g[1],f.position.z-=g[2],S.position.set(0,0,0),delete f.userData.pivot}return f})}_loadNodeShallow(e){const t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",c=[],h=r._invokeOne(function(d){return d.createNodeMesh&&d.createNodeMesh(e)});return h&&c.push(h),s.camera!==void 0&&c.push(r.getDependency("camera",s.camera).then(function(d){return r._getNodeRef(r.cameraCache,s.camera,d)})),r._invokeAll(function(d){return d.createNodeAttachment&&d.createNodeAttachment(e)}).forEach(function(d){c.push(d)}),this.nodeCache[e]=Promise.all(c).then(function(d){let f;if(s.isBone===!0?f=new Lf:d.length>1?f=new hi:d.length===1?f=d[0]:f=new Qt,f!==d[0])for(let m=0,_=d.length;m<_;m++)f.add(d[m]);if(s.name&&(f.userData.name=s.name,f.name=o),xi(f,s),s.extensions&&Cr(n,f,s),s.matrix!==void 0){const m=new St;m.fromArray(s.matrix),f.applyMatrix4(m)}else s.translation!==void 0&&f.position.fromArray(s.translation),s.rotation!==void 0&&f.quaternion.fromArray(s.rotation),s.scale!==void 0&&f.scale.fromArray(s.scale);if(!r.associations.has(f))r.associations.set(f,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){const m=r.associations.get(f);r.associations.set(f,{...m})}return r.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],r=this,s=new hi;n.name&&(s.name=r.createUniqueName(n.name)),xi(s,n),n.extensions&&Cr(t,s,n);const o=n.nodes||[],c=[];for(let h=0,d=o.length;h<d;h++)c.push(r.getDependency("node",o[h]));return Promise.all(c).then(function(h){for(let f=0,m=h.length;f<m;f++){const _=h[f];_.parent!==null?s.add(cw(_)):s.add(_)}const d=f=>{const m=new Map;for(const[_,g]of r.associations)(_ instanceof Ai||_ instanceof vn)&&m.set(_,g);return f.traverse(_=>{const g=r.associations.get(_);g!=null&&m.set(_,g)}),m};return r.associations=d(s),s})}_createAnimationTracks(e,t,n,r,s){const o=[],c=e.name?e.name:e.uuid,h=[];function d(g){g.morphTargetInfluences&&h.push(g.name?g.name:g.uuid)}ir[s.path]===ir.weights?(d(e),e.isGroup&&e.children.forEach(d)):h.push(c);let f;switch(ir[s.path]){case ir.weights:f=la;break;case ir.rotation:f=ca;break;case ir.translation:case ir.scale:f=To;break;default:n.itemSize===1?f=la:f=To;break}const m=r.interpolation!==void 0?Uw[r.interpolation]:ra,_=this._getArrayFromAccessor(n);for(let g=0,S=h.length;g<S;g++){const T=new f(h[g]+"."+ir[s.path],t.array,_,m);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(T),o.push(T)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Cc(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const r=this instanceof ca?Fw:i0;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Ww(i,e,t){const n=e.attributes,r=new Li;if(n.POSITION!==void 0){const c=t.json.accessors[n.POSITION],h=c.min,d=c.max;if(h!==void 0&&d!==void 0){if(r.set(new K(h[0],h[1],h[2]),new K(d[0],d[1],d[2])),c.normalized){const f=Cc(ls[c.componentType]);r.min.multiplyScalar(f),r.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const c=new K,h=new K;for(let d=0,f=s.length;d<f;d++){const m=s[d];if(m.POSITION!==void 0){const _=t.json.accessors[m.POSITION],g=_.min,S=_.max;if(g!==void 0&&S!==void 0){if(h.setX(Math.max(Math.abs(g[0]),Math.abs(S[0]))),h.setY(Math.max(Math.abs(g[1]),Math.abs(S[1]))),h.setZ(Math.max(Math.abs(g[2]),Math.abs(S[2]))),_.normalized){const T=Cc(ls[_.componentType]);h.multiplyScalar(T)}c.max(h)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(c)}i.boundingBox=r;const o=new Ii;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function Hd(i,e,t){const n=e.attributes,r=[];function s(o,c){return t.getDependency("accessor",o).then(function(h){i.setAttribute(c,h)})}for(const o in n){const c=Rc[o]||o.toLowerCase();c in i.attributes||r.push(s(n[o],c))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(c){i.setIndex(c)});r.push(o)}return Nt.workingColorSpace!==$n&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Nt.workingColorSpace}" not supported.`),xi(i,e),Ww(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?kw(i,e.targets,t):i})}const Xw={"king-male":new URL(""+new URL("king-crab-male-BzdrI0C9.glb",import.meta.url).href,import.meta.url).href,"king-female":new URL(""+new URL("king-crab-female-B-M8NXjn.glb",import.meta.url).href,import.meta.url).href,"snow-male":new URL(""+new URL("snow-crab-male-CbLVdW4o.glb",import.meta.url).href,import.meta.url).href,"snow-female":new URL(""+new URL("snow-crab-female-DI9UXbWO.glb",import.meta.url).href,import.meta.url).href},Ll=["gauge","top","bottom"],Vs=.36,Gd=new St().set(0,0,-1,0,-1,0,0,0,0,1,0,0,0,0,0,1),jw=new _s(2,2,2),Vd=new iu(1,24,14),qw=new nu(1,1,2,32).rotateX(Math.PI/2);function po(i,e,t,n){const r=n*3,s=n*9;i.matrix.set(t[s],t[s+1],t[s+2],e[r],t[s+3],t[s+4],t[s+5],e[r+1],t[s+6],t[s+7],t[s+8],e[r+2],0,0,0,1),i.matrixWorldNeedsUpdate=!0}function Yw(i,e){const t=i.geom_type[e],[n,r,s]=i.geom_size.slice(3*e,3*e+3);switch(t){case 0:return[new gs(2*(n||15),2*(r||15)),[1,1,1]];case 2:return[Vd,[n,n,n]];case 3:return[new tu(n,2*r,4,16).rotateX(Math.PI/2),[1,1,1]];case 4:return[Vd,[n,r,s]];case 5:return[qw,[n,n,r]];case 6:return[jw,[n,r,s]];case 7:{const o=i.geom_dataid[e],c=i.mesh_vertadr[o],h=i.mesh_vertnum[o],d=i.mesh_faceadr[o],f=i.mesh_facenum[o],m=new kn;return m.setAttribute("position",new rn(i.mesh_vert.slice(c*3,(c+h)*3),3)),m.setIndex(Array.from(i.mesh_face.slice(d*3,(d+f)*3))),m.computeVertexNormals(),[m,[1,1,1]]}default:return null}}function Kw(i,e,t,n,r=!1){const s=i.mj_name2id(e,7,n);if(s<0)throw Error("MJCF missing camera "+n);const o=Math.tan(So.degToRad(e.cam_fovy[s]/2))*.75,c=r?new da(-.45*o*16/9,.45*o*16/9,.45*o,-.45*o,.005,12):new Dn(So.radToDeg(2*Math.atan(o)),16/9,.005,12);return c.matrixAutoUpdate=!1,po(c,t.cam_xpos,t.cam_xmat,s),c.updateMatrixWorld(!0),c.updateProjectionMatrix(),c}function $w(i,e,t){const n=document.createElement("canvas");n.width=e,n.height=t;const r=n.getContext("2d"),s=r.createImageData(e,t);for(let o=0;o<t;o++)s.data.set(i.subarray((t-1-o)*e*4,(t-o)*e*4),o*e*4);return r.putImageData(s,0,0),{canvas:n,frame:s}}async function Zw(i,e,t,n){const r=new k2({canvas:i,antialias:!0,powerPreference:"high-performance"});r.setPixelRatio(Math.min(devicePixelRatio,2)),r.shadowMap.enabled=!0,r.shadowMap.type=Ks,r.toneMapping=kc,r.toneMappingExposure=1.16;const s=new By,o=new vt(14805478);s.background=o;const c=new hi;s.add(c);const h=new Ab(16449535,12762029,2.15),d=new Ec(16772573,2.7);d.position.set(-2,-3,5),d.shadow.mapSize.set(2048,2048),Object.assign(d.shadow.camera,{left:-2,right:2,top:1.8,bottom:-1.8,near:.05,far:10}),d.shadow.normalBias=.0015,d.shadow.bias=-15e-5,d.castShadow=!0;const f=new Ec(13758207,1.1);f.position.set(2,2,2),s.add(h,d,f);const m=new Zn(new gs(20,20),new os({color:1925241,roughness:.32,metalness:.18,transparent:!0,opacity:.86,side:Vn}));m.position.set(0,0,-1.25),m.receiveShadow=!0,c.add(m);const _=[],g=[],S=[],T=new Map,y=new Set,b=async ce=>{let Ee;for(let he=0;he<4;he++)try{return(await new uw().loadAsync(he?`${ce}?retry=${he}`:ce)).scene}catch(Qe){Ee=Qe}throw Ee},L={};for(const[ce,Ee]of Object.entries(Xw))L[ce]=await b(Ee);for(const ce of["snow-male","snow-female"])L[ce].traverse(Ee=>{if(!Ee.isMesh)return;const he=Ee.geometry?.hasAttribute?.("color");Ee.material=new os({color:he?16777215:10246707,vertexColors:!!he,roughness:.66,metalness:.03}),Ee.castShadow=Ee.receiveShadow=!0});const U=[{key:"king-male",kind:"king",sex:"male"},{key:"king-female",kind:"king",sex:"female"},{key:"snow-male",kind:"snow",sex:"male"},{key:"snow-female",kind:"snow",sex:"female"}];for(let ce=1;ce<t.nbody;ce++){const Ee=e.mj_id2name(t,1,ce);if(!/^crab\d+$/.test(Ee))continue;y.add(ce);const he=new hi;he.matrixAutoUpdate=!1;for(const Qe of U){const Xe=L[Qe.key].clone(!0);Xe.quaternion.setFromRotationMatrix(Gd),Xe.scale.setScalar(Vs),Xe.visible=!1,Xe.traverse(et=>{et.isMesh&&(et.castShadow=!0,et.receiveShadow=!0)}),Xe.userData.kind=Qe.kind,Xe.userData.sex=Qe.sex,Xe.userData.base=Vs,he.add(Xe)}s.add(he),g.push([ce,he])}const I=new hi;I.name="waiting_crabs";for(let ce=0;ce<5;ce++)for(let Ee=0;Ee<8;Ee++){const he=(ce+Ee)%2?"king-female":"king-male",Qe=L[he].clone(!0);Qe.quaternion.setFromRotationMatrix(Gd),Qe.quaternion.premultiply(new zt().setFromAxisAngle(new K(0,0,1),Ee*.7+ce*1.1)),Qe.scale.setScalar(Vs),Qe.position.set(-1.5+(Ee-3.5)*.1,(ce-2)*.16,.57),Qe.traverse(Xe=>{Xe.isMesh&&(Xe.castShadow=!0,Xe.receiveShadow=!0)}),I.add(Qe)}c.add(I);for(let ce=0;ce<t.ngeom;ce++){if(y.has(t.geom_bodyid[ce])||t.geom_group[ce]===4)continue;const Ee=t.geom_matid[ce],he=Ee<0?t.geom_rgba:t.mat_rgba,Qe=4*(Ee<0?ce:Ee),[Xe,et,_e,rt]=he.slice(Qe,Qe+4);if(rt<.015)continue;const gt=e.mj_id2name(t,5,ce)||"",Et=[Xe,et,_e,rt].join(",");T.has(Et)||T.set(Et,new os({color:new vt().setRGB(Xe,et,_e,hn),roughness:rt<1?.21:.55,metalness:rt<1?.04:.22,transparent:rt<1,opacity:rt,depthWrite:rt>=1,side:Vn}));const Ke=Yw(t,ce);if(!Ke)continue;const[at,X]=Ke,ht=new Zn(at,T.get(Et));ht.scale.set(...X),ht.castShadow=rt>.98&&t.geom_type[ce]!==0,ht.receiveShadow=!0;const ot=new hi;ot.matrixAutoUpdate=!1,ot.add(ht),c.add(ot),_.push([ce,ot]),/lens|camera|cam_(top|oblique|bottom)|housing/i.test(gt)&&S.push(ot)}const F=new da(-1,1,1,-1,.01,45);F.up.set(0,0,1);const R=new $2(F,i);R.enablePan=!0,R.maxPolarAngle=Math.PI*.49,R.minZoom=.55,R.maxZoom=6;const E=Object.fromEntries(Ll.map(ce=>[ce,Kw(e,t,n,ce,ce==="gauge")])),D=new lr({color:16777215,side:Vn,toneMapped:!1}),G=new lr({color:0,side:Vn,toneMapped:!1}),N={overview:{target:[.55,0,.72],offset:[1.25,-3.7,2.6],width:6.2,height:1.75},fork:{target:[-.68,0,.69],offset:[.65,-2.9,1.9],width:1.05,height:.9},optical:{target:[-.12,0,.66],offset:[1.15,-3,1.9],width:.95,height:.97},frame:{target:[-.28,.08,.72],offset:[.95,-2.8,.35],width:1.95,height:1.45},buffer:{target:[.24,.26,.66],offset:[1.1,-3.5,2.6],width:1.95,height:1.15}};let q=null;const Y=Object.fromEntries(["wrist1","wrist2","wrist3"].map(ce=>[ce,{id:e.mj_name2id(t,7,ce),cam:new Dn(72,16/9,.004,12)}]));function ie(ce){const{cam:Ee,id:he}=Y[ce];return Ee.matrixAutoUpdate=!1,po(Ee,n.cam_xpos,n.cam_xmat,he),Ee.updateMatrixWorld(!0),Ee}let B="overview",te=new Map;function le(ce=!1){const{width:Ee,height:he}=i.getBoundingClientRect();if(!Ee||!he)return;const Qe=r.getPixelRatio();if(!ce&&Math.abs(i.width-Ee*Qe)<2&&Math.abs(i.height-he*Qe)<2)return;r.setSize(Ee,he,!1);const Xe=N[B],et=Ee/he,_e=Math.max(Xe.height,Xe.width/et);Object.assign(F,{left:-_e*et/2,right:_e*et/2,top:_e/2,bottom:-_e/2}),F.updateProjectionMatrix()}function re(ce){q=Y[ce]?ce:null;const Ee=N[ce];Ee&&(B=ce,F.zoom=1,R.target.set(...Ee.target),F.position.copy(R.target).add(new K(...Ee.offset)),F.lookAt(R.target),R.update(),le(!0))}function Me(){const ce=n.geom_xpos,Ee=n.geom_xmat,he=n.xpos,Qe=n.xmat;for(const[Xe,et]of _)po(et,ce,Ee,Xe);for(const[Xe,et]of g){po(et,he,Qe,Xe);const _e=he[3*Xe],rt=he[3*Xe+1],gt=he[3*Xe+2],Et=Math.abs(_e)<2.55&&Math.abs(rt)<1.9,Ke=rt<-1.7&&rt>-2.8&&Math.abs(_e)<2.4;et.visible=Et&&gt>.02&&gt<1.3||Ke&&gt>-1.8&&gt<1.3}s.updateMatrixWorld(!0)}function ue(){le(),Me();const ce=q?ie(q):F;q&&(ce.aspect=i.clientWidth/i.clientHeight,ce.updateProjectionMatrix()),r.render(s,ce)}function pe(ce,Ee,he){const Qe=Ee+"x"+he;if(!te.has(Qe)){const _e=new di(Ee,he);_e.texture.colorSpace=hn,te.set(Qe,_e)}const Xe=te.get(Qe),et=new Uint8Array(Ee*he*4);r.setRenderTarget(Xe);try{r.render(s,ce),r.readRenderTargetPixels(Xe,0,0,Ee,he,et)}finally{r.setRenderTarget(null)}return $w(et,Ee,he)}function ye(ce,Ee,he,Qe="rgb",Xe){const et=[],_e=s.background,rt=s.overrideMaterial;function gt(at,X){et.push([at,at.visible]),at.visible=X}const Et=Qe==="mask",Ke=!1;try{for(const at of S)gt(at,!1);if(Et||Ke){if(Et)gt(c,!1);else for(const[X,ht]of _)/fiducial|calibration|reference/i.test(e.mj_id2name(t,5,X)||"")||gt(ht,!1);const at=ce==="gauge"?/Carapace_solid_shell/i:/Carapace_solid_shell|Carapace_spines_and_tubercles/i;for(const[X,ht]of g)Xe!=null&&X!==Xe&&gt(ht,!1),ht.visible&&ht.traverse(ot=>{ot.isMesh&&Et&&!at.test(ot.name)&&gt(ot,!1)});s.background=Et?new vt(0):new vt(16777215),s.overrideMaterial=Et?D:G}return pe(E[ce],Ee,he)}finally{s.background=_e,s.overrideMaterial=rt;for(const[at,X]of et)at.visible=X}}const Ye=640,it=360,ee=.17*.36;function Se(ce){const Ee=E.gauge;if(!Ee||!ce)return;const he=ce.getContext("2d"),Qe=ce.width,Xe=ce.height,et=(ot,It,ze)=>{const Gt=new K(ot,It,ze).project(Ee);return[(Gt.x+1)*Qe/2,(1-Gt.y)*Xe/2]},_e=Lr.beltZ+.003,rt=ee/2,gt=Lr.gaugeX-.036,Et=Lr.gaugeX+.036,Ke=et(gt,-rt,_e),at=et(Et,-rt,_e),X=et(Et,rt,_e),ht=et(gt,rt,_e);he.save(),he.lineWidth=2.2,he.strokeStyle="#38bdf8",he.lineJoin="round",he.beginPath(),he.moveTo(Ke[0],Ke[1]),he.lineTo(at[0],at[1]),he.lineTo(X[0],X[1]),he.lineTo(ht[0],ht[1]),he.stroke(),he.strokeStyle="#22c55e",he.lineWidth=1.4,he.setLineDash([5,4]),he.beginPath(),he.moveTo(at[0],at[1]),he.lineTo(X[0],X[1]),he.stroke(),he.setLineDash([]),he.fillStyle="rgba(8,18,28,.72)",he.fillRect(Ke[0]-2,Ke[1]-26,176,20),he.fillStyle="#38bdf8",he.font='600 13px "Microsoft JhengHei", "PingFang TC", sans-serif',he.fillText("U 形模具 開口 170 mm",Ke[0]+4,Ke[1]-12),he.restore()}function Be(ce,Ee){const he=[];if(ce.updateMatrixWorld(!0),ce.traverse(Ke=>{if(!Ke.isMesh||!Ke.geometry?.attributes?.position)return;const at=Ke.geometry.attributes.position,X=Math.max(1,Math.floor(at.count/1200));for(let ht=0;ht<at.count;ht+=X)he.push(new K().fromBufferAttribute(at,ht).applyMatrix4(Ke.matrixWorld))}),he.length<8)return null;let Qe=he[0],Xe=he[0],et=1/0,_e=-1;for(const Ke of he){const at=Ke.distanceToSquared(Ee);at<et&&(et=at,Qe=Ke),at>_e&&(_e=at,Xe=Ke)}const rt=Xe.clone().sub(Qe),gt=rt.lengthSq();if(gt<1e-10)return null;const Et=[[],[],[],[]];for(const Ke of he){const at=Math.min(1,Math.max(0,Ke.clone().sub(Qe).dot(rt)/gt));Et[Math.min(3,Math.floor(at*4))].push(Ke)}return Et.map((Ke,at)=>{if(!Ke.length)return Qe.clone().lerp(Xe,at/3);const X=new K;for(const ht of Ke)X.add(ht);return X.divideScalar(Ke.length)})}function Je(ce){const Ee=g.find(([_e])=>_e===ce)?.[1];if(!Ee)return null;const he=Ee.children.find(_e=>_e.visible);if(!he)return null;he.updateMatrixWorld(!0);const Qe=he.getObjectByName("Carapace_solid_shell"),Xe=new K;Qe?new Li().setFromObject(Qe).getCenter(Xe):Ee.getWorldPosition(Xe);const et=[];return he.traverse(_e=>{if(!/^(L|R)_(walking_leg_[1-4]|cheliped_(cutter|crusher))$/.test(_e.name))return;const rt=Be(_e,Xe);rt&&et.push(rt)}),et.length?{center:Xe,legs:et}:null}function oe(ce,Ee){const he=Je(Ee);if(!he||!ce)return;const Qe=E.bottom,Xe=ce.width,et=ce.height,_e=ce.getContext("2d"),rt=Ke=>{const at=Ke.clone().project(Qe);return[(at.x+1)*Xe/2,(1-at.y)*et/2,at.z]},gt=rt(he.center);_e.save(),_e.lineCap="round",_e.lineJoin="round";for(const Ke of he.legs){const at=Ke.map(rt);_e.strokeStyle="#35d07f",_e.lineWidth=2.2,_e.beginPath(),_e.moveTo(gt[0],gt[1]),_e.lineTo(at[0][0],at[0][1]),_e.stroke(),_e.beginPath(),_e.moveTo(at[0][0],at[0][1]);for(let X=1;X<at.length;X++)_e.lineTo(at[X][0],at[X][1]);_e.stroke();for(const[X,ht]of at)_e.beginPath(),_e.arc(X,ht,4.1,0,Math.PI*2),_e.fillStyle="#22c55e",_e.fill(),_e.lineWidth=1.8,_e.strokeStyle="#b91c1c",_e.stroke()}_e.beginPath(),_e.arc(gt[0],gt[1],5,0,Math.PI*2),_e.fillStyle="#16a34a",_e.fill(),_e.lineWidth=2,_e.strokeStyle="#b91c1c",_e.stroke();const Et=he.legs.length;_e.fillStyle="rgba(8,18,28,.72)",_e.fillRect(8,8,232,26),_e.fillStyle="#86efac",_e.font='600 13px "Microsoft JhengHei", "PingFang TC", sans-serif',_e.fillText(`腳節點辨識 · ${Et} 隻 · ${Et*4} 點`,14,26),_e.restore()}function Pe(ce){const Ee=ce==="gauge"?"gauge_cal_":"cal_";return Array.from({length:4},(he,Qe)=>{const Xe=Ee+Qe,et=e.mj_name2id(t,6,Xe);if(et<0)throw Error("Missing calibration target "+Xe);const _e=new K().fromArray(n.site_xpos,3*et).project(E[ce]);return[(_e.x+1)*Ye/2,(1-_e.y)*it/2]})}function Ft({raw:ce=!1,timeMs:Ee=0,bodyId:he}={}){Me();const Qe={},Xe={};for(const _e of["gauge","top","bottom"])Qe[_e]=ye(_e,Ye,it,"mask",he).frame,Xe[_e]=Pe(_e);const et=ce?Object.fromEntries(Ll.map(_e=>{const rt=ye(_e,640,360,"rgb",he);return _e==="gauge"&&Se(rt.canvas),_e==="bottom"&&oe(rt.canvas,he),[_e,rt.canvas.toDataURL("image/png")]})):null;return{timeMs:Ee,masks:Qe,calibration:Xe,raw:et,references:{gauge:{widthMm:61.2,heightMm:70},top:{widthMm:20,heightMm:20},bottom:{widthMm:20,heightMm:20}},meta:{capture:"three-webgl-from-mujoco-world-and-cameras",rawResolution:[640,360],maskResolution:[Ye,it],maskSource:"renderer mesh-ID carapace pass",fixtureScale:Vs,calibrationSource:"gauge uses the U-mould inner opening; top/bottom use the belt-edge square",bottomIllumination:"idealized transmitted silhouette; no spectral optics"}}}function lt(){return Me(),Object.fromEntries(Ll.map(ce=>[ce,ye(ce,640,360).canvas.toDataURL("image/jpeg",.84)]))}return re("overview"),ue(),{wristImage(ce){Me();const Ee=ie(ce);return Ee.aspect=16/9,Ee.updateProjectionMatrix(),pe(Ee,640,360).canvas.toDataURL("image/jpeg",.72)},setSpecimen(ce,Ee,he,Qe=!1){const Xe=g.find(([et])=>et===ce)?.[1];if(Xe)for(const et of Xe.children){const _e=et.userData.kind==="snow"==!!he&&et.userData.sex==="female"==!!Qe;et.visible=_e,_e&&et.scale.setScalar((et.userData.base??Vs)*Ee)}},consumeWaiting(ce){let Ee=Number.isInteger(ce)?I.children[ce]:null;if(Ee&&!Ee.visible)for(const he of I.children)he.visible=!0;return(!Ee||!Ee.visible)&&(Ee=I.children.filter(he=>he.visible).at(-1)??null),Ee&&(Ee.visible=!1),Ee?I.children.indexOf(Ee):-1},draw:ue,setView:re,captureFrame:Ft,cameraPreviews:lt,dispose(){R.dispose();for(const ce of te.values())ce.dispose();r.dispose()}}}const ua=50,Jw=["red_king","snow","other"],Wd=["width","length"],Xd=5,Qw=10,eT=["gauge","top","bottom"];function Il(i){if(!i.length)return null;const e=[...i].sort((n,r)=>n-r),t=Math.floor(e.length/2);return e.length%2?e[t]:(e[t-1]+e[t])/2}function tT(i,e=ua,t=ua){if(!Array.isArray(i)||i.length!==4||!i.every(o=>Array.isArray(o)&&o.length===2&&o.every(Number.isFinite)))return null;const n=i.map(([o,c],h)=>{const[d,f]=i[(h+1)%4],[m,_]=i[(h+2)%4];return(d-o)*(_-f)-(f-c)*(m-d)});if(!n.every(o=>o>1e-5)&&!n.every(o=>o<-1e-5))return null;const r=[[0,0],[e,0],[e,t],[0,t]],s=i.flatMap(([o,c],h)=>{const[d,f]=r[h];return[[o,c,1,0,0,0,-o*d,-c*d,d],[0,0,0,o,c,1,-o*f,-c*f,f]]});for(let o=0;o<8;o++){let c=o;for(let d=o+1;d<8;d++)Math.abs(s[d][o])>Math.abs(s[c][o])&&(c=d);if(Math.abs(s[c][o])<1e-10)return null;[s[o],s[c]]=[s[c],s[o]];const h=s[o][o];for(let d=o;d<=8;d++)s[o][d]/=h;for(let d=0;d<8;d++){if(d===o)continue;const f=s[d][o];for(let m=o;m<=8;m++)s[d][m]-=f*s[o][m]}}return s.map(o=>o[8])}function so(i,e,t={}){const n=i?.width,r=i?.height,s={valid:!1,error:null,widthMm:null,lengthMm:null,foregroundPixels:0,touchesImageEdge:!1,boxPx:null,resolutionPx:Number.isInteger(n)&&Number.isInteger(r)?[n,r]:null,referenceCornersPx:null};if(!Number.isInteger(n)||!Number.isInteger(r)||n<2||r<2||![n*r,n*r*4].includes(i?.data?.length))return{...s,error:"mask_unavailable"};const o=Number.isFinite(t.widthMm)?t.widthMm:ua,c=Number.isFinite(t.heightMm)?t.heightMm:ua,h=tT(e,o,c);if(!h)return{...s,error:"invalid_reference"};s.referenceCornersPx=e.map(Y=>[...Y]);const d=i.data.length/(n*r);let f=1/0,m=-1/0,_=1/0,g=-1/0,S=n,T=-1,y=r,b=-1,L=!1;const[U,I,F,R,E,D,G,N]=h;function q(Y,ie){const B=G*Y+N*ie+1;if(Math.abs(B)<1e-9){L=!0;return}const te=(U*Y+I*ie+F)/B,le=(R*Y+E*ie+D)/B;f=Math.min(f,te),m=Math.max(m,te),_=Math.min(_,le),g=Math.max(g,le)}for(let Y=0;Y<r;Y++){let ie=n,B=-1;for(let te=0,le=Y*n*d;te<n;te++,le+=d)i.data[le]<128||d===4&&i.data[le+3]<128||(te<ie&&(ie=te),B=te,s.foregroundPixels++);if(!(B<0)){y=Math.min(y,Y),b=Y,S=Math.min(S,ie),T=Math.max(T,B);for(const te of[Y,Y+1])q(ie,te),q(B+1,te)}}return s.foregroundPixels?L||![f,m,_,g].every(Number.isFinite)?{...s,error:"invalid_projection"}:(s.boxPx={left:S,top:y,right:T,bottom:b},s.widthMm=m-f,s.lengthMm=g-_,s.touchesImageEdge=S===0||T===n-1||y===0||b===r-1,s.valid=!s.touchesImageEdge,s.error=s.valid?null:"shell_touches_frame_edge",s):{...s,error:"empty_shell_mask"}}function nT({timeMs:i,masks:e={},calibration:t={},references:n={}}){return{timeMs:Number.isFinite(i)?i:null,gauge:so(e.gauge,t.gauge,n.gauge),top:so(e.top,t.top,n.top),bottom:so(e.bottom,t.bottom,n.bottom),oblique:so(e.oblique,t.oblique,n.oblique)}}function iT(i){const e=t=>Jw.includes(t)?t:"unknown";return{appendageCount:[8,10].includes(i.appendageCount)?i.appendageCount:null,shapeVote:e(i.shapeVote),spineVote:e(i.spineVote),sex:["male","female"].includes(i.sex)?i.sex:"unknown",quality:["clear","occluded","low_confidence"].includes(i.quality)?i.quality:"unknown"}}function rT(i,e,t,n=1){const r=i.filter(o=>o[e]?.valid).map(o=>o[e]),s=o=>Number.isFinite(o)?o*n:null;return{validFrames:r.length,medianMm:s(Il(r.map(o=>o[t+"Mm"]))),medianWidthMm:s(Il(r.map(o=>o.widthMm))),medianLengthMm:s(Il(r.map(o=>o.lengthMm)))}}function sT(i,e,t,n){const r=Object.values(e).filter(d=>d!=="unknown"),s=new Set(r).size>1;let o="unknown";r.length>=2&&!s&&(o=r[0]);let c="unknown",h=null;return n.valid&&t.crossCheckUsable&&Number.isFinite(t.sizeMedianMm)&&(h=t.sizeMedianMm-n.mouldOpeningMm,Math.abs(h)<=n.boundaryMm+1e-9?c="boundary":c=h<0?"through_mould":"blocked_by_mould"),{species:{result:o,knownVotes:r.length,conflict:s},sex:{result:i.sex,source:"camera_2_ventral_flap"},size:{result:c,marginMm:h,mouldOpeningMm:n.mouldOpeningMm,source:"camera_1_shell_extent_against_u_mould_opening"}}}function aT(i,e,t,n){const r=[],s=[];n||s.push("需要 5 至 10 幀時間遞增嘅同步影像。"),t.crossCheckUsable||s.push("第一站未有足夠嘅完整背甲輪廓，未能量度殼闊。"),i.quality!=="clear"&&s.push({occluded:"操作者標記影像有遮擋。",low_confidence:"操作者標記影像信心不足。",unknown:"待操作者確認影像清晰度。"}[i.quality]),e.species.knownVotes>=2&&!e.species.conflict?e.species.result!=="red_king"&&r.push("品種不符："+(e.species.result==="snow"?"雪蟹":"其他蟹種")+"。"):(e.species.knownVotes<2&&s.push("品種有效票不足兩票，請覆核腳數、殼形同棘刺。"),e.species.conflict&&s.push("品種特徵票有衝突。")),i.sex==="unknown"?s.push("腹甲性別未確認。"):i.sex==="female"&&r.push("腹甲觀察記錄為雌性。"),e.size.result==="unknown"?s.push("請設定有效嘅 U 形模具開口同臨界公差。"):e.size.result==="boundary"?s.push("殼闊同模具開口幾乎相等，蟹卡在模具邊緣，交人工覆核。"):e.size.result==="through_mould"&&r.push("背甲窄過 U 形模具開口，可整隻落得入，尺寸不足。");const c=[...r,...s];return r.length?{decision:"reject",reasons:c,blockers:r,checks:s}:s.length?{decision:"review",reasons:c,blockers:r,checks:s}:{decision:"release",reasons:["品種、性別、尺寸全部通過。"],blockers:[],checks:[]}}function oT({id:i,frames:e=[],profile:t={},observations:n={},cameraFiles:r={},capturedAt:s,evidence:o={}}){const c=Wd.includes(t.metric)?t.metric:"width",h=Number.isFinite(t.mouldOpeningMm)?t.mouldOpeningMm:Number.isFinite(t.thresholdMm)?t.thresholdMm:null,d=Number.isFinite(t.boundaryMm)?t.boundaryMm:null,f={metric:c,mouldOpeningMm:h,boundaryMm:d,kind:"simulation_demo",mmPerModelMm:Number.isFinite(t.mmPerModelMm)&&t.mmPerModelMm>0?t.mmPerModelMm:1,valid:h!==null&&h>0&&d!==null&&d>=0&&(t.metric==null||Wd.includes(t.metric))},m=iT(n),_={appendages:m.appendageCount===8?"red_king":m.appendageCount===10?"snow":"unknown",shellShape:m.shapeVote,spineDensity:m.spineVote},g=Object.fromEntries(["gauge","top","bottom"].map(I=>[I,rT(e,I,c,f.mmPerModelMm)])),S=eT.find(I=>g[I].validFrames>0)??"gauge",T={source:"rasterized_carapace_mesh_mask",calibration:"projected_reference_plane_homography",referenceSquareMm:ua,measuredExtent:"axis_aligned_projected_shell_with_spines",widthAxis:"first_reference_edge",lengthAxis:"second_reference_edge",metric:c,sizeCamera:S,sizeFrames:g[S].validFrames,sizeMedianMm:g[S].medianMm,gauge:g.gauge,top:g.top,bottom:g.bottom,oblique:g.oblique,crossCheckUsable:g[S].validFrames>=Xd,mouldOpeningMm:f.mouldOpeningMm},y=e.length>=Xd&&e.length<=Qw&&e.every((I,F)=>Number.isFinite(I.timeMs)&&(!F||I.timeMs>e[F-1].timeMs)),b=sT(m,_,T,f),{decision:L,reasons:U}=aT(m,b,T,y);return{schemaVersion:2,id:i,capturedAt:s??new Date().toISOString(),cameraFiles:r,evidence:o,mode:"B",profile:f,frameCount:e.length,frames:e,observations:m,speciesVotes:_,criteria:b,observationSource:"operator_image_annotation",confidence:{source:"operator_image_quality_assessment",quality:m.quality,calibratedProbability:null},policy:{species:"at_least_two_concordant_and_no_conflicting_votes",size:"shell_wider_than_u_mould_opening_blocks_passage",mouldOpeningStatus:"demo_value_not_calibrated_against_real_carcass_length"},measurements:T,decision:L,reasons:U,finalDecision:L==="review"?null:L,reviewEvents:[]}}function lT(i,{decision:e,operator:t,note:n="",decidedAt:r=new Date().toISOString()}){if(i.decision!=="review"||!["release","reject"].includes(e))throw new Error("Only a queued review can be released or rejected.");if(typeof t!="string"||!t.trim())throw new Error("Operator identity is required.");if(typeof r!="string"||!Number.isFinite(Date.parse(r)))throw new Error("Invalid review timestamp.");const s={decision:e,operator:t.trim(),note:String(n).trim(),decidedAt:r};if(i.finalDecision){const o=i.reviewEvents?.at(-1);if(o&&o.decision===e&&o.operator===s.operator&&o.note===s.note)return i;throw new Error("This review has already been decided.")}return{...i,finalDecision:e,reviewEvents:[...i.reviewEvents||[],s]}}const Fe=i=>document.getElementById(i);Fe("plan-link").href=new URL("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMTYwIiBoZWlnaHQ9IjUxNSIgdmlld0JveD0iMCAwIDExNjAgNTE1IiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idGl0bGUgZGVzYyI+Cjx0aXRsZSBpZD0idGl0bGUiPue0heW4neeOi+ifueWIhumBuOe3mjwvdGl0bGU+PGRlc2MgaWQ9ImRlc2MiPumAj+aYjuS4u+W4tuW+nuW3puWQkeWPs++8jOmghuW6j+e2k+mBjue/u+i9ieOAgeS4iemPoemgreWPilNPLTEwMSDmkKzntLDon7njgILkurrlt6XopobmoLjljYDlnKjkuLvluLbkuIrmlrnvvIzmlL7mtYHlia/luLblnKjkuIvmlrnjgII8L2Rlc2M+CjxkZWZzPjxtYXJrZXIgaWQ9ImFycm93IiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjgiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0byI+PHBhdGggZD0iTTAgMCAxMCA1IDAgMTAiIGZpbGw9IiMzMTU2NTgiLz48L21hcmtlcj48L2RlZnM+CjxyZWN0IHdpZHRoPSIxMTYwIiBoZWlnaHQ9IjUxNSIgZmlsbD0iI2Y1ZjNlYiIvPgo8ZyBmb250LWZhbWlseT0iUGluZ0ZhbmcgSEssTm90byBTYW5zIFRDLHNhbnMtc2VyaWYiIGZpbGw9IiMxNjMzMzciPgo8dGV4dCB4PSI0NCIgeT0iNjUiIGZvbnQtc2l6ZT0iMzQiIGZvbnQtd2VpZ2h0PSI3MDAiPue0heW4neeOi+ifueWIhumBuOe3mjwvdGV4dD48dGV4dCB4PSIxMTE2IiB5PSI2NCIgdGV4dC1hbmNob3I9ImVuZCIgZm9udC1zaXplPSIxNiI+TXVKb0NvIOW3peS9jeS/r+imljwvdGV4dD4KPHBhdGggZD0iTTQ0IDg2SDExMTYiIHN0cm9rZT0iI2I4YzZiZCIvPgo8cmVjdCB4PSI1MCIgeT0iMjMxIiB3aWR0aD0iOTAyIiBoZWlnaHQ9IjY5IiByeD0iOSIgZmlsbD0iI2I4ZDljZCIgc3Ryb2tlPSIjNWY4YjgwIiBzdHJva2Utd2lkdGg9IjIiLz4KPHJlY3QgeD0iNTg0IiB5PSIzOTIiIHdpZHRoPSIzNjgiIGhlaWdodD0iNjAiIHJ4PSI5IiBmaWxsPSIjZTJkMGI2IiBzdHJva2U9IiM5Zjc1NTQiIHN0cm9rZS13aWR0aD0iMiIvPgo8dGV4dCB4PSI1NiIgeT0iMjE2IiBmb250LXNpemU9IjE4Ij7pgI/mmI7kuLvluLY8L3RleHQ+PHRleHQgeD0iNTg0IiB5PSI0NzciIGZvbnQtc2l6ZT0iMTgiPuaUvua1geWJr+W4tjwvdGV4dD4KPHJlY3QgeD0iMzg4IiB5PSIxMDgiIHdpZHRoPSI0NTMiIGhlaWdodD0iNjAiIHJ4PSI1IiBmaWxsPSIjZTdlYWUyIiBzdHJva2U9IiM4NDkzOGEiIHN0cm9rZS13aWR0aD0iMiIvPgo8dGV4dCB4PSIzODciIHk9IjE5MyIgZm9udC1zaXplPSIxNiI+MDHigJMxMCDCtyDkurrlt6XopobmoLjnt6nooZ3moLw8L3RleHQ+CjxwYXRoIGQ9Ik00MzMgMTA4djYwbTQ1LTYwdjYwbTQ1LTYwdjYwbTQ1LTYwdjYwbTQ1LTYwdjYwbTQ1LTYwdjYwbTQ1LTYwdjYwbTQ1LTYwdjYwbTQ1LTYwdjYwIiBzdHJva2U9IiM5OGE3OWMiLz4KPGcgc3Ryb2tlPSIjMzE1NjU4IiBzdHJva2Utd2lkdGg9IjMiIGZpbGw9Im5vbmUiIG1hcmtlci1lbmQ9InVybCgjYXJyb3cpIj4KPHBhdGggZD0iTTYzIDI2NWg3MiIvPjxwYXRoIGQ9Ik0yMzAgMjY1aDkyIi8+PHBhdGggZD0iTTQ0MiAyNjVoNzUiLz48cGF0aCBkPSJNNjM1IDI2NWgxMDAiLz48cGF0aCBkPSJNODgzIDI2NWg4NiIvPgo8cGF0aCBkPSJNNTgzIDI5OHYxMjFoMzg1Ii8+PHBhdGggZD0iTTc4NiAyMzF2LTYwIi8+CjxwYXRoIGQ9Ik04NDQgMTM5aDYxdjc5Ii8+PHBhdGggZD0iTTk0MSAxNThoMzl2MjYxaC0xMCIvPgo8L2c+CjxnIGZvbnQtc2l6ZT0iMTkiIGZvbnQtd2VpZ2h0PSI2NTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiPjx0ZXh0IHg9IjE3OSIgeT0iMjU5Ij4xIOiZn+iHgjwvdGV4dD48dGV4dCB4PSIxNzkiIHk9IjI4MiIgZm9udC1zaXplPSIxNSI+U08tMTAxIOe/u+ifuTwvdGV4dD48dGV4dCB4PSIzODIiIHk9IjI1OSI+5LiJ6Y+h6aCtPC90ZXh0Pjx0ZXh0IHg9IjM4MiIgeT0iMjgyIiBmb250LXNpemU9IjE1Ij7poILoppYgwrcg5pac6KaWIMK3IOW6leimljwvdGV4dD48dGV4dCB4PSI1ODAiIHk9IjI1OSI+MiDomZ/oh4I8L3RleHQ+PHRleHQgeD0iNTgwIiB5PSIyODIiIGZvbnQtc2l6ZT0iMTUiPlNPLTEwMSDmkKzntLDon7k8L3RleHQ+PC9nPgo8dGV4dCB4PSI4NTAiIHk9IjEzMCIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjY1MCI+MyDomZ/oh4I8L3RleHQ+PHRleHQgeD0iODUwIiB5PSIxNTUiIGZvbnQtc2l6ZT0iMTQiPuimhuaguOWPluaUvjwvdGV4dD4KPHRleHQgeD0iOTk2IiB5PSIyNzIiIGZvbnQtc2l6ZT0iMjIiIGZvbnQtd2VpZ2h0PSI2NTAiPueVmeiJmTwvdGV4dD48dGV4dCB4PSI5OTYiIHk9IjQzMCIgZm9udC1zaXplPSIyMiIgZm9udC13ZWlnaHQ9IjY1MCI+5pS+5rWBPC90ZXh0Pgo8L2c+PC9zdmc+Cg==",import.meta.url).href;const cu=["gauge","top","bottom"],cT={release:"留艙",reject:"剔除",review:"人工覆核"},uT={idle:"等候入料",intake:"入料",a1_above:"臂① 移向蟹籠",a1_down:"臂① 伸入蟹籠",a1_close:"臂① 夾實",a1_lift:"臂① 托起",a1_carry:"臂① 腕轉反轉搬往主帶",a1_lower:"臂① 放下主帶",a1_open:"臂① 鬆爪放帶",a1_home:"臂① 復位",a1_retract:"臂① 收回",to_gauge:"送往第一站",measure:"第一站量度",to_scan:"送往拍攝窗",scan:"同步取像",to_hold:"送入艙",to_eject:"送往剔除位",a2_push:"2 號 SO-101 搬往副帶",to_return:"沿副帶放流",a2_above:"臂② 伸向蟹",a2_down:"臂② 下降",a2_close:"臂② 夾實",a2_lift:"臂② 提起",a2_carry:"臂② 搬往副帶1",a2_lower:"臂② 放下",a2_open:"臂② 鬆爪",a2_out:"副帶1 送出",a2_home:"臂② 復位",a3_above:"臂③ 伸向蟹",a3_down:"臂③ 下降",a3_close:"臂③ 夾實",a3_lift:"臂③ 提起",a3_carry:"臂③ 搬往副帶2",a3_lower:"臂③ 放下",a3_open:"臂③ 鬆爪",a3_out:"副帶2 送出",a3_home:"臂③ 復位",to_review:"人工覆核中（限時）",drop:"跌入艙",manual:"手動示範",fault:"致動器異常"},Fr=new Map;let Un,Nn,ke,Ti=!1,r0=0,mo=null,Gi=null,uu=[],hu=null,ms,Fn=!1,Pc=1,Pr=0;const hT=4,du=new Map;let Lc=null,Wi=null,sr=!1;const Kn=i=>{Fe("message").textContent=i};function s0(i){mo=i;const e=Fr.get(i);if(e){for(const t of cu)Fe("img-"+t).src=e.images[t];Fe("capture-label").textContent=i+" · "+e.audit.frameCount+" 組同步影像 · 虛擬 640×360 / 30 fps"}}function a0(i,e,t){const n=URL.createObjectURL(new Blob([e],{type:t})),r=document.createElement("a");r.href=n,r.download=i,r.click(),setTimeout(()=>URL.revokeObjectURL(n),5e3)}function dT(i){const e=i.audit.id,t={"record.json":Ul(JSON.stringify({...i.audit,routing:i.route,events:ke.events.filter(n=>n.id===e)},null,2))};for(const n of cu)t[n+".png"]=Uint8Array.from(atob(i.images[n].split(",")[1]),r=>r.charCodeAt(0));a0(e+".zip",w1(t,{level:0}),"application/zip")}function fu(){const i=[];for(const[e,t]of[...Fr].reverse()){const n=document.createElement("article");n.className="record";const r=document.createElement("div");r.className="record-title";const s=document.createElement("button");s.textContent=e,s.onclick=()=>s0(e);const o=document.createElement("strong");o.textContent=(["inspection","size","workflow"].includes(t.route.mode)?"":"試車 · ")+cT[t.audit.reviewEvents.length?t.audit.finalDecision:t.route.outcome],r.append(s,o);const c=document.createElement("p"),h=t.audit.measurements,d=g=>Number.isFinite(g)?g.toFixed(2)+" mm":"—",f=t.audit.reviewEvents?.at(-1),m=f?f.source==="timeout"?" 人工覆核逾時，視為不通過。":" 人工覆核："+(f.decision==="release"?"通過":"不通過")+"（"+f.operator+"）。":"";c.textContent="第①站殼闊 "+d(h.sizeMedianMm)+" ／模具開口 "+d(t.audit.profile.mouldOpeningMm)+"。"+t.audit.reasons.join(" ")+m;const _=document.createElement("button");_.className="download",_.textContent="下載影像同記錄",_.onclick=()=>dT(t),n.append(r,c,_),i.push(n)}Fe("records").replaceChildren(...i),Fe("log-count").textContent=i.length+" 宗"}const Ic=new Set;function Mi(){const i=ke.phase==="idle",e=ke.review??{},t=!!e.open;Fe("start").disabled=!i||Fn||ke.armBusy||!!ke.queued,Fe("start").hidden=Fn,Fe("pause").disabled=i&&!Fn||ke.phase==="manual"||ke.phase==="fault",Fe("manual-tab").disabled=!(i&&!t&&!ke.armBusy&&!ke.queued||ke.phase==="manual"),Fe("line-tab").disabled=ke.phase==="manual_home",Fe("auto-tab").disabled=ke.phase==="manual"||ke.phase==="manual_home",Fe("specimen").disabled=Fn,Fe("total-done").textContent=String(ke.events.filter(s=>s.type==="completed").length).padStart(2,"0"),Fe("slot-count").textContent=t?"1":"0",Fe("case-label").textContent=ke.activeId??ke.queued?.id??ke.pickJob?.id??"等候個案";const n=Ti?"已暫停":Fn&&ke.phase==="idle"?ke.queued?"全自動 · 準備下一隻":ke.armBusy?"全自動 · 夾取下一隻":"全自動 · 等候":uT[ke.phase]??(ke.phase.startsWith("a3_")?"3 號臂執行覆核":ke.phase==="manual_home"?"致動器復位":"輸送及對位");if(Fe("phase-label").textContent!==n&&(Fe("phase-label").textContent=n),Fe("sim-clock").textContent="T + "+ke.time.toFixed(1)+" s",e.timeout&&e.id&&!Ic.has(e.id)){const s=Fr.get(e.id);s&&(s.audit=l0(s,"reject","系統（逾時）","timeout"),Ic.add(e.id),fu())}Fe("review-case").textContent=e.id?"個案 · "+e.id:"";const r=Fe("review-timer");r.className="review-timer",t?e.decided?(r.textContent=e.passed?"已判：通過":"已判：不通過",r.classList.add(e.passed?"pass":"fail")):(r.textContent="距臂③ "+Number(e.remaining||0).toFixed(1)+" 秒",r.classList.add("live")):e.decided?(r.textContent=e.passed?"已判：通過":"已判：不通過",r.classList.add(e.passed?"pass":"fail")):e.timeout?(r.textContent="逾時 → 不通過",r.classList.add("fail")):r.textContent="未有個案",Fe("approve").disabled=Fe("decline").disabled=!t||e.decided,ke.fault&&Kn(ke.fault)}function o0(i,e,t){return{count:Number(Fe("frames").value),profile:{metric:"width",mouldOpeningMm:Number(Fe("threshold").value),boundaryMm:1,mmPerModelMm:1/Lr.scale},observations:{appendageCount:e?10:8,shapeVote:e?"snow":"red_king",spineVote:e?"snow":"red_king",sex:t==="f"?"female":"male",quality:"clear"}}}function fT(){if(!Fe("threshold").reportValidity()||Fe("threshold").value==="")return;const[i,e,t]=Fe("specimen").value.split("-"),n=i==="snow",r=Number(t);ms=o0(r,n,e),Kn(""),uu=[],Gi=null,hu=null,ke=Un.start("RKC-"+String(++r0).padStart(3,"0")),Nn.setSpecimen(ke.samples.find(s=>s.id===ke.activeId).bodyId,r/160,n,e==="f"),Nn.consumeWaiting?.(ke.pickCell),Mi()}function pT(){const i=[...Fe("specimen").options].map(e=>e.value);return i[Math.floor(Math.random()*i.length)]}function jd(){if(!Fn||Ti||ke.armBusy||ke.queued)return;const i=pT(),[e,t,n]=i.split("-"),r=e==="snow",s=Number(n),o="RKC-"+String(++r0).padStart(3,"0");du.set(o,{mm:s,snow:r,sex:t,settings:o0(s,r,t)}),Fe("specimen").value=i,ke=Un.queuePick(o),Lc=null}function mT(){if(!Fn||Ti||ke.phase!=="idle"||!ke.queued)return;ke=Un.promoteQueued();const i=du.get(ke.activeId);i&&(ms=i.settings),Kn("")}function _T(){const i=ke.pickJob;if(i&&i.id!==Lc){Lc=i.id;const e=du.get(i.id),t=ke.samples.find(n=>n.id===i.id);e&&t&&(Nn.setSpecimen(t.bodyId,e.mm/160,e.snow,e.sex==="f"),Nn.consumeWaiting?.(i.cell))}}function gT(){if(Gi??={start:ke.time,frames:[]},ke.time+.0051<Gi.start+Gi.frames.length/30)return;const i=Gi.frames.length+1>=ms.count,e=Nn.captureFrame({raw:i,timeMs:ke.time*1e3,bodyId:ke.samples.find(t=>t.id===ke.activeId)?.bodyId});Gi.frames.push(nT(e)),i&&(hu=e.raw),!(Gi.frames.length<ms.count)&&(uu=Gi.frames,Gi=null,ke=Un.measureComplete())}function vT(){const i=Nn.captureFrame({raw:!0,timeMs:ke.time*1e3,bodyId:ke.samples.find(s=>s.id===ke.activeId)?.bodyId}),e={...i.raw,gauge:hu?.gauge??i.raw.gauge},t=oT({id:ke.activeId,frames:uu,profile:ms.profile,observations:ms.observations,cameraFiles:Object.fromEntries(cu.map(s=>[s,s+".png"])),capturedAt:new Date().toISOString(),evidence:{...i.meta,source:"virtual MuJoCo cameras",profile:"LeRobot preview output",nominalFps:30,physicalCameraUsed:!1,savedImages:"last synchronized group"}}),n=t.decision,r={audit:t,images:e,route:{mode:"workflow",outcome:n}};Fr.set(t.id,r),s0(t.id),fu(),ke=Fn?Un.decideAuto(n):Un.decide(n)}function l0(i,e,t,n){const r=new Date().toISOString();return i.audit.decision==="review"?lT(i.audit,{decision:e,operator:t,decidedAt:r}):{...i.audit,finalDecision:e,reviewEvents:[...i.audit.reviewEvents||[],{decision:e,operator:t,decidedAt:r,source:n}]}}function Dc(i){const e=ke.review??{},t=e.id,n=Fr.get(t);if(!e.open||!t||!n){Kn("目前沒有進行中的人工覆核。");return}if(e.decided){Kn("這一宗已覆核。");return}const r="船員";try{ke=Un.reviewDecision(i)}catch(s){Kn(s.message);return}n.audit=l0(n,i?"release":"reject",r,i?"human_pass":"human_fail"),Ic.add(t),fu(),Mi(),Kn(i?"已判：通過":"已判：不通過")}function yT(){const i=n=>()=>{try{n()}catch(r){Kn(r.message)}};Fe("start").onclick=i(fT),Fe("pause").onclick=()=>{Ti=!Ti,Fe("pause").textContent=Ti?"繼續流水線":"暫停流水線",Mi()},Fe("speed").onchange=n=>{Pc=Number(n.target.value)},Fe("approve").onclick=i(()=>Dc(!0)),Fe("decline").onclick=i(()=>Dc(!1)),Fe("view").onchange=n=>Nn.setView(n.target.value);const e=n=>{n&&(Fn=!1),ke=Un.setManual(n),Fe("automatic").hidden=n,Fe("manual").hidden=!n,Fe("line-tab").setAttribute("aria-pressed",String(!n&&!Fn)),Fe("manual-tab").setAttribute("aria-pressed",String(n)),Fe("auto-tab").setAttribute("aria-pressed","false"),!n&&sr&&Fe("record").click(),n?(Fe("demo-arm").value="0",t()):(Fe("view").value="overview",Nn.setView("overview")),Mi()};function t(){const n=Number(Fe("demo-arm").value);try{Un.manualStage(n)}catch(r){Fe("demo-arm").value=String(ke.manualArm),Kn(r.message);return}ke=Un.snapshot(),Nn.setSpecimen(ke.samples.find(r=>r.id==="DEMO").bodyId,n===0?1:.72),Fe("view").value="wrist"+(n+1),Nn.setView(Fe("view").value);for(const[r,s]of Object.entries(ke.armTargets)){const o=Fe(r);o.parentNode.hidden=!r.startsWith("r"+(n+1)+"_"),o.value=s,o.parentNode.querySelector("output").textContent=Number(s).toFixed(2)+" rad"}Kn(n===0?"夾實後調低腕轉角度，從腕鏡方向順時針翻身。":"夾實細蟹，移到副帶上方後放開。")}Fe("demo-arm").onchange=t;for(const[n,r]of[["grasp",!0],["letgo",!1]])Fe(n).onclick=i(()=>{Un.manualGrip(r),Kn(r?"已附著夾爪":"已放開")});Fe("line-tab").onclick=i(()=>{Fn=!1,e(!1),Fe("line-tab").setAttribute("aria-pressed","true"),Mi()}),Fe("manual-tab").onclick=i(()=>{Fn=!1,e(!0),Mi()}),Fe("auto-tab").onclick=i(()=>{Fn=!0,Ti=!1,Pr=0,Fe("auto-tab").setAttribute("aria-pressed","true"),Fe("line-tab").setAttribute("aria-pressed","false"),Fe("manual-tab").setAttribute("aria-pressed","false"),Fe("pause").textContent="暫停流水線",Mi()}),Fe("record").onclick=()=>{sr=!sr,sr&&(Wi={kind:"mujoco_joint_demonstration",units:"metres and radians",nominalFps:30,steps:[]}),Fe("record").textContent=sr?"停止錄製":"開始錄製關節示範",Fe("episode-export").disabled=sr||!Wi?.steps.length},Fe("episode-export").onclick=()=>a0("mujoco-joint-demo.json",JSON.stringify(Wi,null,2),"application/json");for(const n of document.querySelectorAll("[data-camera]"))n.onclick=()=>{const r=n.dataset.camera;Fr.has(mo)&&(Fe("zoom-image").src=Fr.get(mo).images[r],Fe("zoom-image").alt=Fe("img-"+r).alt,Fe("zoom-name").textContent=mo+" · "+Fe("img-"+r).alt,Fe("zoom").showModal())};Fe("close-zoom").onclick=()=>Fe("zoom").close()}async function bT(){const i=await Promise.all([o1,l1,c1].map(async _=>{const g=await fetch(_);if(!g.ok)throw Error("WASM 分段載入失敗");return g.blob()})),e=URL.createObjectURL(new Blob(i,{type:"application/wasm"})),t=await a1({locateFile:()=>e}),n=new t.MjVFS,r=Object.assign({"./assets/Carapace_solid_shell.msh":fv,"./assets/Carapace_solid_shell.png":pv,"./assets/Carapace_spines_and_tubercles.msh":mv,"./assets/Carapace_spines_and_tubercles.png":_v,"./assets/Corneas.msh":gv,"./assets/Corneas.png":vv,"./assets/L_cheliped_cutter.msh":yv,"./assets/L_cheliped_cutter.png":bv,"./assets/L_walking_leg_1.msh":xv,"./assets/L_walking_leg_1.png":Sv,"./assets/L_walking_leg_2.msh":Mv,"./assets/L_walking_leg_2.png":Ev,"./assets/L_walking_leg_3.msh":wv,"./assets/L_walking_leg_3.png":Tv,"./assets/R_cheliped_crusher.msh":Av,"./assets/R_cheliped_crusher.png":Rv,"./assets/R_walking_leg_1.msh":Cv,"./assets/R_walking_leg_1.png":Pv,"./assets/R_walking_leg_2.msh":Lv,"./assets/R_walking_leg_2.png":Iv,"./assets/R_walking_leg_3.msh":Dv,"./assets/R_walking_leg_3.png":Nv,"./assets/Rostrum_mouthparts_and_antennae.msh":Fv,"./assets/Rostrum_mouthparts_and_antennae.png":Uv,"./assets/Ventral_plates_and_tucked_P5.msh":Ov,"./assets/Ventral_plates_and_tucked_P5.png":kv,"./assets/base_motor_holder_so101_v1.stl":Bv,"./assets/base_so101_v2.stl":zv,"./assets/motor_holder_so101_base_v1.stl":Hv,"./assets/motor_holder_so101_wrist_v1.stl":Gv,"./assets/moving_jaw_so101_gripper_part0_v1.stl":Vv,"./assets/moving_jaw_so101_gripper_part1_v1.stl":Wv,"./assets/moving_jaw_so101_gripper_v1.stl":Xv,"./assets/moving_jaw_so101_v1.stl":jv,"./assets/rotation_pitch_so101_v1.stl":qv,"./assets/sts3215_03a_no_horn_v1.stl":Yv,"./assets/sts3215_03a_v1.stl":Kv,"./assets/under_arm_so101_v1.stl":$v,"./assets/upper_arm_so101_v1.stl":Zv,"./assets/waveshare_mounting_plate_so101_v2.stl":Jv,"./assets/wrist_roll_follower_so101_camera_mount.stl":Qv,"./assets/wrist_roll_follower_so101_gripper_part0_v1.stl":e1,"./assets/wrist_roll_follower_so101_v1.stl":t1,"./assets/wrist_roll_pitch_so101_v2.stl":n1}),s=await Promise.all(Object.entries(r).map(async([_,g])=>{const S=await fetch(g);if(!S.ok)throw Error("資產載入失敗 "+_);return[_.slice(2),new Uint8Array(await S.arrayBuffer())]}));for(const[_,g]of s)n.addBuffer(_,g);const o=t.MjModel.from_xml_string(u1,n);n.delete();const c=new t.MjData(o);Un=Y2(t,o,c),Nn=await Zw(Fe("world"),t,o,c),ke=Un.snapshot();const h=["底座","肩","肘","腕俯仰","腕轉","夾爪"];Object.keys(ke.armPositions).forEach((_,g)=>{const S=t.mj_name2id(o,19,_),[T,y]=o.actuator_ctrlrange.slice(S*2,S*2+2),b=document.createElement("label");b.className="field";const L=document.createElement("span");L.className="slider-label",L.textContent=h[g%6];const U=document.createElement("output");L.append(U);const I=document.createElement("input");Object.assign(I,{type:"range",id:_,min:T,max:y,value:0,step:(y-T)/600}),I.oninput=()=>{const F=Number(I.value);U.textContent=F.toFixed(3)+" rad",Un.setManualTarget(_,F)},b.append(L,I),Fe("sliders").append(b)}),yT(),Fe("loading").hidden=!0,Fe("engine-state").textContent="運行中",Mi();let d=performance.now(),f=0;function m(_){const g=Math.max(0,Math.min(.1,(_-d)/1e3));d=_;try{if(!Ti&&ke.phase!=="fault"){if(ke=Un.update((ke.phase==="scan"?1/30:g)*Pc),window.__state=ke,ke.phase==="measure"?gT():ke.phase==="scan"&&vT(),ke.phase==="manual"&&ke.activeId&&Fe("manual").hidden){Fe("automatic").hidden=!0,Fe("manual").hidden=!1,Fe("demo-arm").value="1",Fe("demo-arm").disabled=!0,Fe("view").value="wrist2",Nn.setView("wrist2");for(const[S,T]of Object.entries(ke.armTargets)){const y=Fe(S);y.parentNode.hidden=!S.startsWith("r2_"),y.value=T,y.parentNode.querySelector("output").textContent=T.toFixed(2)+" rad"}Kn("已量出細蟹。可開始錄製，再夾住搬到副帶。")}if(ke.phase!=="manual"&&Fe("demo-arm").disabled&&(sr&&Fe("record").click(),Fe("automatic").hidden=!1,Fe("manual").hidden=!0,Fe("demo-arm").disabled=!1,Fe("view").value="overview",Nn.setView("overview")),sr&&ke.phase==="manual"&&(!Wi.steps.length||ke.time-Wi.steps.at(-1).time>=1/30-.003)){const S={time:ke.time,targets:ke.armTargets,positions:ke.armPositions,arm:ke.manualArm+1,attached:ke.attached,crab:ke.samples.find(T=>T.id===(ke.activeId??"DEMO"))};(!Wi.steps.length||ke.time-(Wi.lastImageTime??-1)>=.2)&&(S.camera="wrist"+S.arm,S.jpeg=Nn.wristImage(S.camera),Wi.lastImageTime=ke.time),Wi.steps.push(S)}Fn&&ke.review.open&&!ke.review.decided&&Dc(!0),Fn&&!Ti&&(ke.phase==="idle"&&ke.queued&&!ke.arm2Busy?(Pr=0,mT()):!ke.armBusy&&!ke.queued?ke.events.some(S=>S.type==="started")?(Pr+=(ke.phase==="scan"?1/30:g)*Pc,Pr>=hT&&(Pr=0,jd())):(jd(),Pr=0):Pr=0),_T()}_-f>45&&(Nn.draw(),Mi(),f=_)}catch(S){Ti=!0,Mi(),Kn(S.message),console.error(S)}requestAnimationFrame(m)}requestAnimationFrame(m)}bT().catch(i=>{Fe("loading").textContent="場景載入失敗："+i.message,Fe("engine-state").textContent="載入失敗",console.error(i)});const xT=Object.freeze(Object.defineProperty({__proto__:null},Symbol.toStringTag,{value:"Module"}));
