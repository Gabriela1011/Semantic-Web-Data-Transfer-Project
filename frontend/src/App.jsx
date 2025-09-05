import { useState, useEffect } from "react";
import "./App.css";
import Button1RDF from "./components/Button1RDF";
import Table from "./components/Table";
import Button2insertJSON from "./components/Button2insertJSON";
import Button3interogareJSON from "./components/Button3interogareJSON";
import Button4insertGraphQL from "./components/Button4insertGraphQL";
import Table2 from "./components/Table2";


export default function App() {
  const [table1Data, setTable1Data] = useState([]);
  const [tabel2Data, setTabel2Data] = useState([]);
  const [dropdownKeys, setDropdownKeys] = useState([]);

  return (
    <div>
      <Button1RDF setTable1Data={setTable1Data} />
      <Table data={table1Data} />
     
      {table1Data.length > 0 && <Button2insertJSON data={table1Data}/>}
      
      <Button3interogareJSON setTabel2Data={setTabel2Data} setDropdownKeys={setDropdownKeys} />
      <Table2 data={tabel2Data}/>

      {tabel2Data.length > 0 && <Button4insertGraphQL dropdownKeys={dropdownKeys} data={tabel2Data} setDropdownKeys={setDropdownKeys} />}
    </div>
  );
}
