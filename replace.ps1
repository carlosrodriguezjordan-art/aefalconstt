$htmlPath = "C:\Users\acer\.gemini\antigravity\scratch\ae-falcons\teams.html"
$html = [System.IO.File]::ReadAllText($htmlPath)

$teraStart = $html.IndexOf("<!-- TERCERA A (Grup 1) -->")
$matchesStart = $html.IndexOf('<div class="matches-section"', $teraStart)
# Find the exact end of the matches-section. It ends right before the closing </div> of league-tera.
# We look for TERCERA B Comment, and go slightly back.
$terbStart = $html.IndexOf("<!-- TERCERA B (Grup 1) -->", $matchesStart)

# We want to keep the closing </div> of league-tera which is typically right before TERCERA B, minus some whitespaces.
# Actually, let's just find "</div>`r`n            </div>`r`n`r`n            <!-- TERCERA B"
$endMatches = $html.LastIndexOf("</div>", $terbStart - 30)

$part1 = $html.Substring(0, $matchesStart)
$part2 = $html.Substring($endMatches) # We keep the closing </div> of league-tera

$newMatches = @"
<div class="matches-section" style="margin-top: 50px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #333; padding-bottom: 10px; margin-bottom: 20px;">
                        <h3 class="font-heading" style="margin: 0;">Calendario y Resultados</h3>
                        <span class="text-gray" style="font-size: 0.85rem;">Extraídos de rtbtt.com</span>
                    </div>
                    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 15px;">
                        <!-- J1 -->
                        <div class="card" style="padding: 15px; border-left: 4px solid #4CAF50; background: rgba(0,0,0,0.2);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">
                                <span>Jornada 1 • 28/09/25</span>
                                <span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Visitante</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">CTT OLESA</strong>
                                <span style="font-size: 1.2rem; font-weight: bold; color: #4CAF50; white-space: nowrap;">2-4</span>
                            </div>
                        </div>
                        <!-- J2 -->
                        <div class="card" style="padding: 15px; border-left: 4px solid #4CAF50; background: rgba(0,0,0,0.2);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">
                                <span>Jornada 2 • 04/10/25</span>
                                <span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Local</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">LLUÏSOS DE GRÀCIA 'A'</strong>
                                <span style="font-size: 1.2rem; font-weight: bold; color: #4CAF50; white-space: nowrap;">6-0</span>
                            </div>
                        </div>
                        <!-- J3 -->
                        <div class="card" style="padding: 15px; border-left: 4px solid #4CAF50; background: rgba(0,0,0,0.2);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">
                                <span>Jornada 3 • 19/10/25</span>
                                <span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Visitante</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">CTT VILANOVA DEL CAMI</strong>
                                <span style="font-size: 1.2rem; font-weight: bold; color: #4CAF50; white-space: nowrap;">1-5</span>
                            </div>
                        </div>
                        <!-- J4 -->
                        <div class="card" style="padding: 15px; border-left: 4px solid #4CAF50; background: rgba(0,0,0,0.2);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">
                                <span>Jornada 4 • 25/10/25</span>
                                <span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Local</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">CTT SANT QUIRZE DEL VALLÈS</strong>
                                <span style="font-size: 1.2rem; font-weight: bold; color: #4CAF50; white-space: nowrap;">6-0</span>
                            </div>
                        </div>
                        <!-- J5 -->
                        <div class="card" style="padding: 15px; border-left: 4px solid #4CAF50; background: rgba(0,0,0,0.2);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">
                                <span>Jornada 5 • 02/11/25</span>
                                <span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Visitante</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">CTT CASTELLGALÍ</strong>
                                <span style="font-size: 1.2rem; font-weight: bold; color: #4CAF50; white-space: nowrap;">1-5</span>
                            </div>
                        </div>
                        <!-- J6 -->
                        <div class="card" style="padding: 15px; border-left: 4px solid #4CAF50; background: rgba(0,0,0,0.2);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">
                                <span>Jornada 6 • 08/11/25</span>
                                <span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Visitante</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">ASS.E. DE PING PONG VIA TRAJANA</strong>
                                <span style="font-size: 1.2rem; font-weight: bold; color: #4CAF50; white-space: nowrap;">2-4</span>
                            </div>
                        </div>
                        <!-- J7 -->
                        <div class="card" style="padding: 15px; border-left: 4px solid #f44336; background: rgba(0,0,0,0.2);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">
                                <span>Jornada 7 • 15/11/25</span>
                                <span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Local</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">CTT SANTA P. FECOSAUTO</strong>
                                <span style="font-size: 1.2rem; font-weight: bold; color: #f44336; white-space: nowrap;">2-4</span>
                            </div>
                        </div>
                        <!-- J8 -->
                        <div class="card" style="padding: 15px; border-left: 4px solid #f44336; background: rgba(0,0,0,0.2);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">
                                <span>Jornada 8 • 23/11/25</span>
                                <span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Visitante</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">CTT ATENEU 1882</strong>
                                <span style="font-size: 1.2rem; font-weight: bold; color: #f44336; white-space: nowrap;">4-2</span>
                            </div>
                        </div>
                        <!-- J9 -->
                        <div class="card" style="padding: 15px; border-left: 4px solid #4CAF50; background: rgba(0,0,0,0.2);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">
                                <span>Jornada 9 • 29/11/25</span>
                                <span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Local</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">MASQUEFA TTC</strong>
                                <span style="font-size: 1.2rem; font-weight: bold; color: #4CAF50; white-space: nowrap;">6-0</span>
                            </div>
                        </div>
                        <!-- J10 -->
                        <div class="card" style="padding: 15px; border-left: 4px solid #4CAF50; background: rgba(0,0,0,0.2);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">
                                <span>Jornada 10 • 13/12/25</span>
                                <span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Visitante</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">CTT SALLENT</strong>
                                <span style="font-size: 1.2rem; font-weight: bold; color: #4CAF50; white-space: nowrap;">2-4</span>
                            </div>
                        </div>
                        <!-- J11 -->
                        <div class="card" style="padding: 15px; border-left: 4px solid #4CAF50; background: rgba(0,0,0,0.2);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">
                                <span>Jornada 11 • 10/01/26</span>
                                <span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Local</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">TURRIS BADALONA</strong>
                                <span style="font-size: 1.2rem; font-weight: bold; color: #4CAF50; white-space: nowrap;">6-0</span>
                            </div>
                        </div>
                        <!-- J12 -->
                        <div class="card" style="padding: 15px; border-left: 4px solid #4CAF50; background: rgba(0,0,0,0.2);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">
                                <span>Jornada 12 • 17/01/26</span>
                                <span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Local</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">CTT OLESA</strong>
                                <span style="font-size: 1.2rem; font-weight: bold; color: #4CAF50; white-space: nowrap;">6-0</span>
                            </div>
                        </div>
                        <!-- J13 -->
                        <div class="card" style="padding: 15px; border-left: 4px solid #4CAF50; background: rgba(0,0,0,0.2);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">
                                <span>Jornada 13 • 24/01/26</span>
                                <span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Visitante</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">LLUÏSOS DE GRÀCIA 'A'</strong>
                                <span style="font-size: 1.2rem; font-weight: bold; color: #4CAF50; white-space: nowrap;">1-5</span>
                            </div>
                        </div>
                        <!-- J14 -->
                        <div class="card" style="padding: 15px; border-left: 4px solid #4CAF50; background: rgba(0,0,0,0.2);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">
                                <span>Jornada 14 • 31/01/26</span>
                                <span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Local</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">CTT VILANOVA DEL CAMI</strong>
                                <span style="font-size: 1.2rem; font-weight: bold; color: #4CAF50; white-space: nowrap;">4-2</span>
                            </div>
                        </div>
                        <!-- J15 -->
                        <div class="card" style="padding: 15px; border-left: 4px solid #4CAF50; background: rgba(0,0,0,0.2);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">
                                <span>Jornada 15 • 08/02/26</span>
                                <span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Visitante</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">CTT SANT QUIRZE DEL VALLÈS</strong>
                                <span style="font-size: 1.2rem; font-weight: bold; color: #4CAF50; white-space: nowrap;">0-6</span>
                            </div>
                        </div>
                        <!-- J16 -->
                        <div class="card" style="padding: 15px; border-left: 4px solid #4CAF50; background: rgba(0,0,0,0.2);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">
                                <span>Jornada 16 • 28/02/26</span>
                                <span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Local</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">CTT CASTELLGALÍ</strong>
                                <span style="font-size: 1.2rem; font-weight: bold; color: #4CAF50; white-space: nowrap;">5-1</span>
                            </div>
                        </div>
                        <!-- Pendientes -->
                        <!-- J17 -->
                        <div class="card" style="padding: 15px; border-left: 4px solid #555; background: rgba(0,0,0,0.2);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">
                                <span>Jornada 17 • 21/03/26 17:00</span>
                                <span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Local</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">ASS.E. DE PING PONG VIA TRAJANA</strong>
                                <span style="font-size: 1.2rem; font-weight: bold; color: #999; white-space: nowrap;">-</span>
                            </div>
                        </div>
                        <!-- J18 -->
                        <div class="card" style="padding: 15px; border-left: 4px solid #555; background: rgba(0,0,0,0.2);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">
                                <span>Jornada 18 • 12/04/26 11:00</span>
                                <span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Visitante</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">CTT SANTA P. FECOSAUTO</strong>
                                <span style="font-size: 1.2rem; font-weight: bold; color: #999; white-space: nowrap;">-</span>
                            </div>
                        </div>
                        <!-- J19 -->
                        <div class="card" style="padding: 15px; border-left: 4px solid #555; background: rgba(0,0,0,0.2);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">
                                <span>Jornada 19 • 18/04/26 17:00</span>
                                <span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Local</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">CTT ATENEU 1882</strong>
                                <span style="font-size: 1.2rem; font-weight: bold; color: #999; white-space: nowrap;">-</span>
                            </div>
                        </div>
                        <!-- J20 -->
                        <div class="card" style="padding: 15px; border-left: 4px solid #555; background: rgba(0,0,0,0.2);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">
                                <span>Jornada 20 • 26/04/26 11:00</span>
                                <span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Visitante</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">MASQUEFA TTC</strong>
                                <span style="font-size: 1.2rem; font-weight: bold; color: #999; white-space: nowrap;">-</span>
                            </div>
                        </div>
                        <!-- J21 -->
                        <div class="card" style="padding: 15px; border-left: 4px solid #555; background: rgba(0,0,0,0.2);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">
                                <span>Jornada 21 • 02/05/26 17:00</span>
                                <span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Local</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">CTT SALLENT</strong>
                                <span style="font-size: 1.2rem; font-weight: bold; color: #999; white-space: nowrap;">-</span>
                            </div>
                        </div>
                        <!-- J22 -->
                        <div class="card" style="padding: 15px; border-left: 4px solid #555; background: rgba(0,0,0,0.2);">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.8rem; color: #888;">
                                <span>Jornada 22 • 09/05/26 11:00</span>
                                <span style="text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px;">Visitante</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: white; font-size: 0.95rem; line-height: 1.2; padding-right: 10px;">TURRIS BADALONA</strong>
                                <span style="font-size: 1.2rem; font-weight: bold; color: #999; white-space: nowrap;">-</span>
                            </div>
                        </div>
                    </div>
                </div>
"@

$newHtml = $part1 + $newMatches + $part2
[System.IO.File]::WriteAllText($htmlPath, $newHtml)

