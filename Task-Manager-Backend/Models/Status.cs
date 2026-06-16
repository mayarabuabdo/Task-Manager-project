namespace Task_Manager.Models
{
  public class Status
  {
    public int Id {  get; set; }
    public string Name { get; set; }
    public ICollection<TaskToDo> Tasks { get; set; }  
  }
}
